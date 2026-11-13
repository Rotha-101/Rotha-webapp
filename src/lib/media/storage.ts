import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve, sep } from "node:path";

import { del, put } from "@vercel/blob";

import { CloudflareR2Storage, type WorkerR2Bucket } from "./r2-storage";

// Where uploaded image bytes live. Cloudflare R2 or Vercel Blob in production
// (the deployment filesystem is read-only); a local directory in development
// and e2e, served by src/app/uploads/[...key]/route.ts. NOT public/: `next start`
// snapshots public/ at boot, so a file written there later would 404 until a restart.
// Pure (no Next imports) so the seed script can use it.

export interface StorageAdapter {
  readonly kind: "blob" | "local" | "r2";
  put(key: string, body: Buffer, contentType: string): Promise<{ url: string }>;
  delete(key: string, url: string): Promise<void>;
}

export const LOCAL_URL_PREFIX = "/uploads/";

export function uploadsDir(): string {
  // turbopackIgnore: a runtime directory, not a source file — without the
  // hint, output tracing pulls the whole project into the server bundle.
  return resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.UPLOADS_DIR || ".uploads");
}

/** Resolves a key under the uploads dir, refusing anything that escapes it. */
export function localPathForKey(key: string): string | null {
  const root = uploadsDir();
  const full = resolve(/*turbopackIgnore: true*/ root, key);
  return full.startsWith(root + sep) ? full : null;
}

const localAdapter: StorageAdapter = {
  kind: "local",
  async put(key, body) {
    const path = localPathForKey(key);
    if (!path) throw new Error(`Refusing to write outside uploads: ${key}`);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, body);
    return { url: LOCAL_URL_PREFIX + key };
  },
  async delete(key) {
    const path = localPathForKey(key);
    if (path) await rm(path, { force: true });
  },
};

const blobAdapter: StorageAdapter = {
  kind: "blob",
  async put(key, body, contentType) {
    const result = await put(key, body, {
      access: "public",
      contentType,
      // Keys already carry a UUID; a random suffix would only make them
      // unpredictable to our own delete path.
      addRandomSuffix: false,
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    });
    return { url: result.url };
  },
  async delete(_key, url) {
    await del(url);
  },
};

export function getStorage(): StorageAdapter {
  // 1. Cloudflare Workers native R2 binding
  const workerBucket = (globalThis as unknown as { MEDIA_BUCKET?: WorkerR2Bucket }).MEDIA_BUCKET;
  if (workerBucket) {
    return new CloudflareR2Storage(
      process.env.R2_PUBLIC_URL ? {
        accountId: process.env.R2_ACCOUNT_ID ?? "",
        bucketName: process.env.R2_BUCKET_NAME ?? "",
        accessKeyId: "",
        secretAccessKey: "",
        publicUrl: process.env.R2_PUBLIC_URL,
      } : undefined,
      workerBucket,
    );
  }

  // 2. Cloudflare R2 S3-compatible REST API (Node.js runtime / scripts)
  if (
    process.env.R2_ACCOUNT_ID &&
    process.env.R2_BUCKET_NAME &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY
  ) {
    return new CloudflareR2Storage({
      accountId: process.env.R2_ACCOUNT_ID,
      bucketName: process.env.R2_BUCKET_NAME,
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      publicUrl: process.env.R2_PUBLIC_URL,
    });
  }

  // 3. Vercel Blob store
  if (process.env.BLOB_READ_WRITE_TOKEN) return blobAdapter;

  if (process.env.VERCEL) {
    throw new Error(
      "Neither BLOB_READ_WRITE_TOKEN nor Cloudflare R2 credentials are set. Connect a storage provider — the deployment filesystem is read-only, so uploads cannot be stored on disk.",
    );
  }

  // 4. Local disk storage (development & testing)
  return localAdapter;
}
