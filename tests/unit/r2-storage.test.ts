import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { CloudflareR2Storage, type WorkerR2Bucket } from "@/lib/media/r2-storage";

describe("CloudflareR2Storage", () => {
  it("uploads via Worker native R2Bucket binding and computes URL", async () => {
    let storedKey = "";
    let storedBody: unknown = null;
    let storedOpts: unknown = null;

    const mockBucket: WorkerR2Bucket = {
      async put(key, body, opts) {
        storedKey = key;
        storedBody = body;
        storedOpts = opts;
        return { key };
      },
      async delete() {},
      async get() {
        return null;
      },
    };

    const storage = new CloudflareR2Storage(
      {
        accountId: "test-account",
        bucketName: "test-bucket",
        accessKeyId: "key",
        secretAccessKey: "secret",
        publicUrl: "https://media.chearotha.dev",
      },
      mockBucket,
    );

    const testBuf = Buffer.from("test-image-data");
    const result = await storage.put("media/2026/avatar.png", testBuf, "image/png");

    assert.equal(storedKey, "media/2026/avatar.png");
    assert.deepEqual(storedBody, testBuf);
    assert.equal(
      (storedOpts as { httpMetadata?: { contentType?: string } })?.httpMetadata?.contentType,
      "image/png",
    );
    assert.equal(result.url, "https://media.chearotha.dev/media/2026/avatar.png");
  });

  it("deletes via Worker native R2Bucket binding", async () => {
    let deletedKey = "";
    const mockBucket: WorkerR2Bucket = {
      async put() {
        return { key: "" };
      },
      async delete(key) {
        deletedKey = Array.isArray(key) ? key[0] : key;
      },
      async get() {
        return null;
      },
    };

    const storage = new CloudflareR2Storage(undefined, mockBucket);
    await storage.delete("media/2026/old.png");
    assert.equal(deletedKey, "media/2026/old.png");
  });
});

