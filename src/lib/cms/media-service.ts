import "server-only";

import { eq } from "drizzle-orm";

import { ActionError } from "@/lib/cms/define-action";
import { getDb } from "@/lib/db";
import { media, type MediaRow } from "@/lib/db/schema";
import { isRaster, mediaKey, MediaValidationError, processImage } from "@/lib/media/process";
import { getStorage } from "@/lib/media/storage";

/** Reads, validates and stores an uploaded file; returns the stored object. */
export async function storeFile(file: FormDataEntryValue | null, field = "file") {
  if (!(file instanceof File) || file.size === 0) {
    throw new ActionError("Choose an image to upload.", { fieldErrors: { [field]: "Choose an image to upload." } });
  }
  let image;
  try {
    image = await processImage(Buffer.from(await file.arrayBuffer()));
  } catch (error) {
    if (error instanceof MediaValidationError) {
      throw new ActionError(error.message, { fieldErrors: { [field]: error.message } });
    }
    throw error;
  }
  const storage = getStorage();
  const key = mediaKey(image.ext);
  const { url } = await storage.put(key, image.body, image.mime);
  return {
    storage: storage.kind,
    key,
    url,
    // Display only; stripped of any path the browser may have sent.
    originalFilename: (file.name.split(/[\\/]/).pop() || "upload").slice(0, 200),
    mime: image.mime,
    bytes: image.body.length,
    width: image.width,
    height: image.height,
    blurDataUrl: image.blurDataUrl,
  };
}

/** Best effort: the row is already gone, so a failed object delete only
 *  leaves an orphaned file, which is logged rather than surfaced. */
export async function deleteStoredObject(row: Pick<MediaRow, "key" | "url">) {
  try {
    await getStorage().delete(row.key, row.url);
  } catch (error) {
    console.error("[cms media] could not delete stored object", row.key, error);
  }
}

/**
 * Checks a picked media id exists and suits the slot. Photos and screenshots
 * must be raster: they render with a blur placeholder (SVGs have none), and an
 * SVG "photo" is never what the editor meant.
 */
export async function assertMedia(
  id: string | undefined | null,
  field: string,
  opts: { raster?: boolean } = {},
): Promise<void> {
  if (!id) return;
  const [row] = await getDb().select({ mime: media.mime }).from(media).where(eq(media.id, id));
  if (!row) {
    throw new ActionError("The chosen image no longer exists.", {
      fieldErrors: { [field]: "That image was deleted. Choose another one." },
    });
  }
  if (opts.raster && !isRaster(row.mime)) {
    throw new ActionError("This slot needs a photo, not an SVG.", {
      fieldErrors: { [field]: "Choose a PNG, JPEG or WebP image here — SVG is for logos." },
    });
  }
}
