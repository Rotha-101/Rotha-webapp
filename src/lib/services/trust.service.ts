import "server-only";

import { eq } from "drizzle-orm";
import type { z } from "zod";

import { NotFoundError } from "@/lib/api/errors";
import { assertMedia } from "@/lib/cms/media-service";
import type { trustMarkSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, nextSortOrder, updateVersioned } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";
import { trustMarks, type TrustMarkRow } from "@/lib/db/schema";
import { isUuid } from "@/lib/cms/admin-queries";

export type TrustMarkInput = z.infer<typeof trustMarkSchema>;

export class TrustService {
  async listTrustMarks(): Promise<TrustMarkRow[]> {
    return getDb()
      .select()
      .from(trustMarks)
      .orderBy(trustMarks.sortOrder, trustMarks.createdAt);
  }

  async getTrustMark(id: string): Promise<TrustMarkRow> {
    if (!isUuid(id)) throw new NotFoundError(`Client logo with id '${id}' not found.`);
    const [row] = await getDb().select().from(trustMarks).where(eq(trustMarks.id, id));
    if (!row) throw new NotFoundError(`Client logo with id '${id}' not found.`);
    return row;
  }

  async createTrustMark(data: TrustMarkInput, userId: string): Promise<TrustMarkRow> {
    await assertMedia(data.logoMediaId, "logoMediaId");
    const db = getDb();
    const [row] = await db
      .insert(trustMarks)
      .values({
        name: data.name,
        href: data.href ?? null,
        logoMediaId: data.logoMediaId ?? null,
        size: data.size,
        sortOrder: await nextSortOrder(db, "trust"),
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateTrustMark(
    id: string,
    data: TrustMarkInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<TrustMarkRow> {
    if (!isUuid(id)) throw new NotFoundError(`Client logo with id '${id}' not found.`);
    await assertMedia(data.logoMediaId, "logoMediaId");

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      getDb()
        .update(trustMarks)
        .set({
          name: data.name,
          href: data.href ?? null,
          logoMediaId: data.logoMediaId ?? null,
          size: data.size,
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(trustMarks.id, trustMarks.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async deleteTrustMark(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) throw new NotFoundError(`Client logo with id '${id}' not found.`);
    const [row] = await getDb()
      .delete(trustMarks)
      .where(eq(trustMarks.id, id))
      .returning({ id: trustMarks.id });
    if (!row) throw new NotFoundError(`Client logo with id '${id}' not found.`);
    return row;
  }
}

export const trustService = new TrustService();