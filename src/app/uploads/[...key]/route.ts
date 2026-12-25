import { readFile } from "node:fs/promises";
import { extname } from "node:path";

import { getStorage, localPathForKey } from "@/lib/media/storage";

// Serves locally stored uploads (dev, e2e, self-hosting without Blob). With the
// Blob adapter active every URL is an absolute Blob URL, so this route 404s.
// Not public/: `next start` snapshots public/ at boot, so files written later
// would 404 until a restart.

const TYPES: Readonly<Record<string, string>> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string[] }> },
): Promise<Response> {
  if (getStorage().kind !== "local") return new Response(null, { status: 404 });

  const { key } = await params;
  // Reject traversal, null bytes, or backslash escapes before filesystem resolution.
  if (
    key.length === 0 ||
    key.some((seg) => !seg || seg === "." || seg === ".." || seg.includes("\\") || seg.includes("\0"))
  ) {
    return new Response(null, { status: 404 });
  }
  const relative = key.join("/");
  const ext = extname(relative).toLowerCase();
  const type = TYPES[ext];
  // Path-escape guard: localPathForKey refuses anything outside UPLOADS_DIR.
  const path = type ? localPathForKey(relative) : null;
  if (!path) return new Response(null, { status: 404 });

  let body: Buffer;
  try {
    body = await readFile(path);
  } catch {
    return new Response(null, { status: 404 });
  }

  const headers: Record<string, string> = {
    "Content-Type": type,
    // Keys embed a fresh UUID on every upload/replace and are never reused.
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-site",
    // Opened directly, an SVG or PDF is a document on this origin. Uploads are
    // already screened for scripts; the sandbox makes sure nothing in one
    // could ever run.
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  };
  if (ext === ".pdf") {
    headers["Content-Disposition"] = 'inline; filename="document.pdf"';
  }

  return new Response(new Uint8Array(body), { headers });
}
