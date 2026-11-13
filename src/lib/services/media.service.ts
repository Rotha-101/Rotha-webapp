import "server-only";

import { eq } from "drizzle-orm";

import { ConflictError, NotFoundError } from "@/lib/api/errors";
import {
  getMediaUsages,
  isUuid,
  listMedia,
  type MediaDto,
} from "@/lib/cms/admin-queries";
import { deleteStoredObject, storeFile } from "@/lib/cms/media-service";
import { getDb } from "@/lib/db";
import { media, type MediaRow } from "@/lib/db/schema";

export class MediaService {
  async listMedia(): Promise<MediaDto[]> {
    return listMedia();
  }

  async getMedia(id: string): Promise<MediaRow> {
    if (!isUuid(id)) throw new NotFoundError(`Media item with id '${id}' not found.`);
    const [row] = await getDb().select().from(media).where(eq(media.id, id));
    if (!row) throw new NotFoundError(`Media item with id '${id}' not found.`);
    return row;
  }

  async uploadMedia(file: FormDataEntryValue | null, alt: string, userId: string): Promise<MediaRow> {
    const stored = await storeFile(file);
    const trimmedAlt = String(alt ?? "").trim().slice(0, 300);
    const [row] = await getDb()
      .insert(media)
      .values({
        ...stored,
        alt: trimmedAlt,
        createdBy: userId,
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateMediaAlt(id: string, alt: string, userId: string): Promise<MediaRow> {
    if (!isUuid(id)) throw new NotFoundError(`Media item with id '${id}' not found.`);
    const trimmedAlt = String(alt ?? "").trim().slice(0, 300);
    const [row] = await getDb()
      .update(media)
      .set({ alt: trimmedAlt, updatedAt: new Date(), updatedBy: userId })
      .where(eq(media.id, id))
      .returning();
    if (!row) throw new NotFoundError(`Media item with id '${id}' not found.`);
    return row;
  }

  async deleteMedia(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) throw new NotFoundError(`Media item with id '${id}' not found.`);
    const usages = await getMediaUsages(id);
    if (usages.length > 0) {
      throw new ConflictError(
        `This image is used in ${usages.length} place${usages.length === 1 ? "" : "s"}. Remove or replace it there first.`,
      );
    }

    const [row] = await getDb().select().from(media).where(eq(media.id, id));
    if (!row) throw new NotFoundError(`Media item with id '${id}' not found.`);

    await getDb().delete(media).where(eq(media.id, id));
    await deleteStoredObject(row);
    return { id };
  }
}

export const mediaService = new MediaService();