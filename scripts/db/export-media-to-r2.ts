import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import nextEnv from "@next/env";

import { CloudflareR2Storage } from "../../src/lib/media/r2-storage";
import { uploadsDir } from "../../src/lib/media/storage";

nextEnv.loadEnvConfig(process.cwd());

// Syncs all local media files in .uploads/ to Cloudflare R2 bucket.
// Can run either:
// 1. Directly via S3 REST API if R2 environment variables are present.
// 2. Or generates a Wrangler CLI batch script (upload-to-r2.bat) for one-click upload.

function getAllFiles(dirPath: string, arrayOfFiles: string[] = []): string[] {
  if (!existsSync(dirPath)) return arrayOfFiles;
  const files = readdirSync(dirPath);

  for (const file of files) {
    const fullPath = join(dirPath, file);
    if (statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  }

  return arrayOfFiles;
}

function detectMime(filePath: string): string {
  const lower = filePath.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  if (lower.endsWith(".pdf")) return "application/pdf";
  return "application/octet-stream";
}

async function exportMediaToR2() {
  const rootDir = uploadsDir();
  console.log(`📁 Scanning media files in: ${rootDir}`);

  const allFiles = getAllFiles(rootDir);
  console.log(`✓ Found ${allFiles.length} media file(s) on disk.\n`);

  if (allFiles.length === 0) {
    console.log("No media files found to export.");
    return;
  }

  const accountId = process.env.R2_ACCOUNT_ID;
  const bucketName = process.env.R2_BUCKET_NAME || "chearotha-media-prod";
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const publicUrl = process.env.R2_PUBLIC_URL;

  const hasCredentials = Boolean(accountId && accessKeyId && secretAccessKey);

  // 1. Generate Wrangler CLI batch script regardless
  const wranglerCommands: string[] = ["@echo off", "echo Uploading media files to Cloudflare R2..."];

  for (const filePath of allFiles) {
    const relativeKey = relative(rootDir, filePath).replace(/\\/g, "/");
    wranglerCommands.push(
      `npx wrangler r2 object put ${bucketName}/${relativeKey} --file="${filePath}" --content-type="${detectMime(filePath)}"`
    );
  }

  wranglerCommands.push("echo Done uploading all files to Cloudflare R2!");
  const batchScriptPath = resolve(process.cwd(), "scripts/upload-to-r2.bat");
  writeFileSync(batchScriptPath, wranglerCommands.join("\r\n"), "utf8");
  console.log(`✓ Generated Wrangler batch upload script: ${batchScriptPath}`);

  // 2. If credentials are present, execute direct S3 upload
  if (hasCredentials && accountId && accessKeyId && secretAccessKey) {
    console.log(`\n🚀 Uploading ${allFiles.length} files to Cloudflare R2 bucket '${bucketName}'...`);
    const storage = new CloudflareR2Storage({
      accountId,
      bucketName,
      accessKeyId,
      secretAccessKey,
      publicUrl,
    });

    let uploadedCount = 0;
    for (const filePath of allFiles) {
      const relativeKey = relative(rootDir, filePath).replace(/\\/g, "/");
      const buffer = readFileSync(filePath);
      const mime = detectMime(filePath);
      try {
        const { url } = await storage.put(relativeKey, buffer, mime);
        uploadedCount++;
        console.log(`  ✓ [${uploadedCount}/${allFiles.length}] ${relativeKey} -> ${url}`);
      } catch (err) {
        console.error(`  ✖ Failed to upload ${relativeKey}:`, (err as Error).message);
      }
    }
    console.log(`\n🎉 Upload completed! ${uploadedCount}/${allFiles.length} files transferred to R2.`);
  } else {
    console.log("\n💡 R2 credentials (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY) not found in environment.");
    console.log("   You can run the generated batch upload script at any time using Wrangler:");
    console.log("   .\\scripts\\upload-to-r2.bat");
  }
}

exportMediaToR2()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Media export failed:", err);
    process.exit(1);
  });

