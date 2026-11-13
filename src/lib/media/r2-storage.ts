import { createHash, createHmac } from "node:crypto";

import type { StorageAdapter } from "./storage";

// Minimal, zero-dependency Cloudflare R2 storage adapter implementing the StorageAdapter interface.
// Supports both:
// 1. Cloudflare Workers native R2Bucket binding (in-worker execution)
// 2. Cloudflare R2 S3-compatible REST API via AWS SigV4 (Node.js runtime, CLI migration scripts, Vercel)

export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl?: string; // e.g. "https://media.chearotha.dev" or R2 dev subdomain
}

export interface WorkerR2Bucket {
  put(
    key: string,
    value: ArrayBuffer | ArrayBufferView | ReadableStream | string | null | Blob,
    options?: {
      httpMetadata?: {
        contentType?: string;
        cacheControl?: string;
      };
    },
  ): Promise<{ key: string }>;
  delete(keys: string | string[]): Promise<void>;
  get(key: string): Promise<{ body: ReadableStream } | null>;
}

/** AWS SigV4 helper for signing R2 S3-compatible REST requests using node:crypto */
function signAwsV4({
  method,
  url,
  region = "auto",
  service = "s3",
  accessKeyId,
  secretAccessKey,
  headers,
  payloadHash,
  date,
}: {
  method: string;
  url: URL;
  region?: string;
  service?: string;
  accessKeyId: string;
  secretAccessKey: string;
  headers: Record<string, string>;
  payloadHash: string;
  date: Date;
}): Record<string, string> {
  const amzDate = date.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);

  const signedHeadersMap: Record<string, string> = {
    ...headers,
    host: url.host,
    "x-amz-date": amzDate,
    "x-amz-content-sha256": payloadHash,
  };

  const sortedHeaderKeys = Object.keys(signedHeadersMap)
    .map((k) => k.toLowerCase())
    .sort();

  const canonicalHeaders = sortedHeaderKeys
    .map((k) => `${k}:${signedHeadersMap[k].trim()}\n`)
    .join("");

  const signedHeaders = sortedHeaderKeys.join(";");

  const canonicalRequest = [
    method,
    url.pathname,
    url.search ? url.search.slice(1) : "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    createHash("sha256").update(canonicalRequest).digest("hex"),
  ].join("\n");

  const kDate = createHmac("sha256", `AWS4${secretAccessKey}`).update(dateStamp).digest();
  const kRegion = createHmac("sha256", kDate).update(region).digest();
  const kService = createHmac("sha256", kRegion).update(service).digest();
  const kSigning = createHmac("sha256", kService).update("aws4_request").digest();
  const signature = createHmac("sha256", kSigning).update(stringToSign).digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return {
    ...signedHeadersMap,
    authorization,
  };
}

export class CloudflareR2Storage implements StorageAdapter {
  readonly kind = "r2" as const;
  private readonly config?: R2Config;
  private readonly bucketBinding?: WorkerR2Bucket;

  constructor(
    config?: R2Config,
    bucketBinding?: WorkerR2Bucket,
  ) {
    this.config = config;
    this.bucketBinding = bucketBinding;
  }

  async put(key: string, body: Buffer, contentType: string): Promise<{ url: string }> {
    // 1. Worker runtime with native R2Bucket binding
    if (this.bucketBinding) {
      await this.bucketBinding.put(key, body, {
        httpMetadata: {
          contentType,
          cacheControl: "public, max-age=31536000, immutable",
        },
      });
      const publicBase = this.config?.publicUrl?.replace(/\/$/, "") ?? "";
      return { url: publicBase ? `${publicBase}/${key}` : `/${key}` };
    }

    // 2. Node.js runtime / scripts using S3-compatible REST API
    if (!this.config) {
      throw new Error("Cloudflare R2 configuration is required when not in Worker environment.");
    }

    const { accountId, bucketName, accessKeyId, secretAccessKey, publicUrl } = this.config;
    const url = new URL(`https://${accountId}.r2.cloudflarestorage.com/${bucketName}/${encodeURIComponent(key).replace(/%2F/g, "/")}`);
    const payloadHash = createHash("sha256").update(body).digest("hex");

    const signedHeaders = signAwsV4({
      method: "PUT",
      url,
      accessKeyId,
      secretAccessKey,
      headers: {
        "content-type": contentType,
        "cache-control": "public, max-age=31536000, immutable",
      },
      payloadHash,
      date: new Date(),
    });

    const res = await fetch(url.toString(), {
      method: "PUT",
      headers: signedHeaders,
      body: new Uint8Array(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`R2 upload failed (${res.status} ${res.statusText}): ${errText}`);
    }

    const publicBase = publicUrl?.replace(/\/$/, "");
    const finalUrl = publicBase
      ? `${publicBase}/${key}`
      : `https://${bucketName}.${accountId}.r2.cloudflarestorage.com/${key}`;

    return { url: finalUrl };
  }

  async delete(key: string): Promise<void> {
    // 1. Worker runtime
    if (this.bucketBinding) {
      await this.bucketBinding.delete(key);
      return;
    }

    // 2. Node.js runtime
    if (!this.config) return;

    const { accountId, bucketName, accessKeyId, secretAccessKey } = this.config;
    const url = new URL(`https://${accountId}.r2.cloudflarestorage.com/${bucketName}/${encodeURIComponent(key).replace(/%2F/g, "/")}`);
    const payloadHash = createHash("sha256").update("").digest("hex");

    const signedHeaders = signAwsV4({
      method: "DELETE",
      url,
      accessKeyId,
      secretAccessKey,
      headers: {},
      payloadHash,
      date: new Date(),
    });

    const res = await fetch(url.toString(), {
      method: "DELETE",
      headers: signedHeaders,
    });

    if (!res.ok && res.status !== 404) {
      const errText = await res.text().catch(() => "");
      throw new Error(`R2 delete failed (${res.status} ${res.statusText}): ${errText}`);
    }
  }
}
