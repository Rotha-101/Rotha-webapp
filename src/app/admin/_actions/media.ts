"use server";

import { eq, inArray } from "drizzle-orm";
import { z } from "zod";

import { unusedMediaIds } from "@/lib/cms/admin-queries";
import { ActionError, defineAction } from "@/lib/cms/define-action";
import { deleteStoredObject, storeFile } from "@/lib/cms/media-service";
import { mediaAltSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { media, projects, siteSettings, testimonials } from "@/lib/db/schema";
import { isRaster } from "@/lib/media/process";
import { mediaService } from "@/lib/services/media.service";

const idSchema = z.object({ id: z.uuid({ error: "Missing image id." }) });

export const uploadMedia = defineAction({
  permission: "media:write",
  // Uploading changes nothing on the public site until the image is used.
  revalidate: false,
  async run({ user, formData }) {
    const alt = String(formData.get("alt") ?? "").trim().slice(0, 300);
    const row = await mediaService.uploadMedia(formData.get("file"), alt, user.id);
    return {
      message: `Uploaded ${row.originalFilename}.`,
      data: {
        id: row.id,
        url: row.url,
        width: row.width,
        height: row.height,
        mime: row.mime,
        bytes: row.bytes,
        alt: row.alt,
        originalFilename: row.originalFilename,
        blurDataUrl: row.blurDataUrl,
        createdAt: row.createdAt.toISOString(),
      },
    };
  },
});

export const updateMediaAlt = defineAction({
  permission: "media:write",
  schema: mediaAltSchema.extend(idSchema.shape),
  revalidate: false,
  async run({ user, data }) {
    await mediaService.updateMediaAlt(data.id, data.alt, user.id);
    return "Default alt text saved.";
  },
});

/** Slots that render with a blur placeholder or as a photo: never SVG. */
async function usedAsPhoto(id: string): Promise<boolean> {
  const db = getDb();
  const [s, p, t] = await Promise.all([
    db.select({ hero: siteSettings.heroPortraitMediaId, about: siteSettings.aboutPhotoMediaId }).from(siteSettings),
    db.select({ id: projects.id }).from(projects).where(eq(projects.screenshotMediaId, id)),
    db.select({ id: testimonials.id }).from(testimonials).where(eq(testimonials.avatarMediaId, id)),
  ]);
  return s.some((x) => x.hero === id || x.about === id) || p.length > 0 || t.length > 0;
}

export const replaceMedia = defineAction({
  permission: "media:write",
  schema: idSchema,
  async run({ user, data, formData }) {
    const db = getDb();
    const [old] = await db.select().from(media).where(eq(media.id, data.id));
    if (!old) throw new ActionError("This image no longer exists.");

    const stored = await storeFile(formData.get("file"));
    if (!isRaster(stored.mime) && (await usedAsPhoto(old.id))) {
      await deleteStoredObject(stored);
      throw new ActionError("This image is used as a photo or screenshot, so it cannot become an SVG.", {
        fieldErrors: { file: "Upload a PNG, JPEG or WebP — this image is used as a photo." },
      });
    }

    // Same row, new object under a new key: every usage switches at once,
    // and the old URL (cached for a year) is never reused for new bytes.
    await db
      .update(media)
      .set({ ...stored, updatedAt: new Date(), updatedBy: user.id })
      .where(eq(media.id, old.id));
    await deleteStoredObject(old);
    return "Image replaced everywhere it is used.";
  },
});

export const deleteMedia = defineAction({
  permission: "media:delete",
  schema: idSchema,
  async run({ data }) {
    await mediaService.deleteMedia(data.id);
    return { redirectTo: "/admin/media?status=deleted" };
  },
});

export const deleteUnusedMedia = defineAction({
  permission: "media:delete",
  async run() {
    const ids = await unusedMediaIds();
    if (ids.size === 0) return "No unused images to delete.";
    const db = getDb();
    const rows = await db.select().from(media).where(inArray(media.id, [...ids]));
    await db.delete(media).where(inArray(media.id, [...ids]));
    await Promise.all(rows.map(deleteStoredObject));
    return `Deleted ${rows.length} unused image${rows.length === 1 ? "" : "s"}.`;
  },
});
