import { randomUUID } from "node:crypto";

import sharp from "sharp";

// Validates and normalises an uploaded image. Pure (no Next imports) so the
// seed script and the unit tests use exactly the code the admin upload uses.
//
// The client's declared MIME type and filename are never trusted: the format
// comes from the file's own magic bytes, then sharp must agree.

export const MAX_RASTER_BYTES = 4 * 1024 * 1024; // Vercel caps request bodies at 4.5 MB
export const MAX_SVG_BYTES = 2 * 1024 * 1024;
export const MAX_DIMENSION = 8000;

export type ImageFormat = "png" | "jpeg" | "webp" | "svg";

export const MIME: Readonly<Record<ImageFormat, string>> = {
  png: "image/png",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
};

const EXT: Readonly<Record<ImageFormat, string>> = {
  png: "png",
  jpeg: "jpg",
  webp: "webp",
  svg: "svg",
};

export class MediaValidationError extends Error {}

export interface ProcessedImage {
  readonly format: ImageFormat;
  readonly mime: string;
  readonly ext: string;
  readonly body: Buffer;
  readonly width: number;
  readonly height: number;
  readonly blurDataUrl: string | null;
}

export const isRaster = (mime: string) => mime !== MIME.svg;

/** Detects the real format from the first bytes. null = not an accepted type. */
export function sniffFormat(buf: Buffer): ImageFormat | null {
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "png";
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpeg";
  }
  if (
    buf.length >= 12 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "webp";
  }
  // SVG is text: skip a BOM, an XML prolog and comments, then expect <svg.
  const head = buf
    .subarray(0, 4096)
    .toString("utf8")
    .replace(/^﻿/, "")
    .replace(/<\?xml[\s\S]*?\?>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trimStart();
  if (/^<svg[\s>]/i.test(head)) return "svg";
  return null;
}

// Rejected, not sanitised: a sanitiser that misses one vector serves a stored
// XSS from the site's origin (local adapter). Logos never need any of this.
const SVG_DENY: readonly [RegExp, string][] = [
  [/<script/i, "script elements"],
  [/\son[a-z]+\s*=/i, "event-handler attributes"],
  [/javascript:/i, "javascript: URLs"],
  [/<foreignObject/i, "foreignObject"],
  [/<(iframe|embed|object)/i, "embedded documents"],
  [/<!(DOCTYPE|ENTITY)/i, "DOCTYPE/ENTITY declarations"],
  [/(?:xlink:)?href\s*=\s*["']\s*(?:https?:)?\/\//i, "external references"],
];

export function svgProblems(source: string): string[] {
  return SVG_DENY.filter(([re]) => re.test(source)).map(([, label]) => label);
}

export async function processImage(input: Buffer): Promise<ProcessedImage> {
  if (input.length === 0) throw new MediaValidationError("The file is empty.");

  const format = sniffFormat(input);
  if (!format) {
    throw new MediaValidationError(
      "Unsupported file. Upload a PNG, JPEG, WebP or SVG image.",
    );
  }

  if (format === "svg") {
    if (input.length > MAX_SVG_BYTES) {
      throw new MediaValidationError("SVG files are limited to 2 MB.");
    }
    const problems = svgProblems(input.toString("utf8"));
    if (problems.length) {
      throw new MediaValidationError(
        `This SVG contains ${problems.join(", ")}, which are not allowed.`,
      );
    }
    let meta: sharp.Metadata;
    try {
      meta = await sharp(input).metadata();
    } catch {
      // librsvg refuses an SVG with no intrinsic size before we can ask.
      throw new MediaValidationError(
        "This SVG could not be read. It needs a width and height or a viewBox so its size is known.",
      );
    }
    // tech-item.tsx sizes a logo by its aspect ratio; an SVG without a
    // readable width/height (or viewBox) would render at the wrong size.
    if (!meta.width || !meta.height) {
      throw new MediaValidationError(
        "This SVG has no width/height or viewBox, so its size is unknown.",
      );
    }
    return {
      format,
      mime: MIME.svg,
      ext: EXT.svg,
      body: input,
      width: meta.width,
      height: meta.height,
      blurDataUrl: null,
    };
  }

  if (input.length > MAX_RASTER_BYTES) {
    throw new MediaValidationError("Images are limited to 4 MB.");
  }

  let meta: sharp.Metadata;
  try {
    meta = await sharp(input).metadata();
  } catch {
    throw new MediaValidationError("This image is damaged or not a real image.");
  }
  if (meta.format !== format || !meta.width || !meta.height) {
    throw new MediaValidationError("This image is damaged or not a real image.");
  }
  if (meta.width > MAX_DIMENSION || meta.height > MAX_DIMENSION) {
    throw new MediaValidationError(
      `Images are limited to ${MAX_DIMENSION}×${MAX_DIMENSION} pixels.`,
    );
  }

  // rotate() bakes the EXIF orientation into the pixels; re-encoding then
  // drops all metadata — including GPS from phone photos — by default.
  const pipeline = sharp(input).rotate();
  const encoded =
    format === "png"
      ? pipeline.png()
      : format === "jpeg"
        ? pipeline.jpeg({ quality: 90, mozjpeg: true })
        : pipeline.webp({ quality: 90 });
  const { data: body, info } = await encoded.toBuffer({
    resolveWithObject: true,
  });

  const blur = await sharp(body)
    .resize(10, 10, { fit: "inside" })
    .webp({ quality: 50 })
    .toBuffer();

  return {
    format,
    mime: MIME[format],
    ext: EXT[format],
    body,
    width: info.width,
    height: info.height,
    blurDataUrl: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

/** Server-generated storage key. Never derived from the client's filename. */
export function mediaKey(ext: string, now = new Date()): string {
  return `media/${now.getUTCFullYear()}/${randomUUID()}.${ext}`;
}

export const MAX_PDF_BYTES = 4 * 1024 * 1024;

/** Detects a genuine PDF header (`%PDF-`) from magic bytes. */
export function sniffPdf(buf: Buffer): boolean {
  return (
    buf.length >= 5 &&
    buf[0] === 0x25 && // %
    buf[1] === 0x50 && // P
    buf[2] === 0x44 && // D
    buf[3] === 0x46 && // F
    buf[4] === 0x2d // -
  );
}

/** Validates an uploaded PDF document (CV / whitepaper). */
export function validatePdf(input: Buffer): Buffer {
  if (input.length === 0) throw new MediaValidationError("The file is empty.");
  if (input.length > MAX_PDF_BYTES) {
    throw new MediaValidationError("PDF documents are limited to 4 MB.");
  }
  if (!sniffPdf(input)) {
    throw new MediaValidationError(
      "Unsupported file. Upload a valid PDF document.",
    );
  }
  return input;
}

export function documentKey(ext: string, now = new Date()): string {
  return `documents/${now.getUTCFullYear()}/${randomUUID()}.${ext}`;
}
