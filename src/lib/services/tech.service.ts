import "server-only";

import { asc, eq, sql } from "drizzle-orm";
import type { z } from "zod";

import { NotFoundError } from "@/lib/api/errors";
import { assertMedia } from "@/lib/cms/media-service";
import type { techGroupSchema, techItemSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, nextSortOrder, updateVersioned } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";
import {
  techGroups,
  techItems,
  type TechGroupRow,
  type TechItemRow,
} from "@/lib/db/schema";
import { isUuid } from "@/lib/cms/admin-queries";

export type TechGroupInput = z.infer<typeof techGroupSchema>;
export type TechItemInput = z.infer<typeof techItemSchema>;

export class TechService {
  async listGroups(): Promise<TechGroupRow[]> {
    return getDb()
      .select()
      .from(techGroups)
      .orderBy(asc(techGroups.sortOrder), asc(techGroups.createdAt));
  }

  async listItems(): Promise<TechItemRow[]> {
    return getDb()
      .select()
      .from(techItems)
      .orderBy(asc(techItems.sortOrder), asc(techItems.createdAt));
  }

  async getGroup(id: string): Promise<TechGroupRow> {
    if (!isUuid(id)) throw new NotFoundError(`Tech group with id '${id}' not found.`);
    const [row] = await getDb().select().from(techGroups).where(eq(techGroups.id, id));
    if (!row) throw new NotFoundError(`Tech group with id '${id}' not found.`);
    return row;
  }

  async getItem(id: string): Promise<TechItemRow> {
    if (!isUuid(id)) throw new NotFoundError(`Tech item with id '${id}' not found.`);
    const [row] = await getDb().select().from(techItems).where(eq(techItems.id, id));
    if (!row) throw new NotFoundError(`Tech item with id '${id}' not found.`);
    return row;
  }

  async createGroup(data: TechGroupInput, userId: string): Promise<TechGroupRow> {
    const db = getDb();
    const [row] = await db
      .insert(techGroups)
      .values({
        ...data,
        sortOrder: await nextSortOrder(db, "techGroups"),
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateGroup(
    id: string,
    data: TechGroupInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<TechGroupRow> {
    if (!isUuid(id)) throw new NotFoundError(`Tech group with id '${id}' not found.`);

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      getDb()
        .update(techGroups)
        .set({
          ...data,
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(techGroups.id, techGroups.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async deleteGroup(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) throw new NotFoundError(`Tech group with id '${id}' not found.`);
    const [row] = await getDb()
      .delete(techGroups)
      .where(eq(techGroups.id, id))
      .returning({ id: techGroups.id });
    if (!row) throw new NotFoundError(`Tech group with id '${id}' not found.`);
    return row;
  }

  async createItem(data: TechItemInput, userId: string): Promise<TechItemRow> {
    await assertMedia(data.logoMediaId, "logoMediaId");
    const db = getDb();

    const [group] = await db
      .select({ id: techGroups.id })
      .from(techGroups)
      .where(eq(techGroups.id, data.groupId));
    if (!group) throw new NotFoundError(`Tech group with id '${data.groupId}' does not exist.`);

    const [row] = await db
      .insert(techItems)
      .values({
        ...data,
        sortOrder: await nextSortOrder(db, "techItems", sql`group_id = ${data.groupId}`),
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateItem(
    id: string,
    data: TechItemInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<TechItemRow> {
    if (!isUuid(id)) throw new NotFoundError(`Tech item with id '${id}' not found.`);
    await assertMedia(data.logoMediaId, "logoMediaId");

    const db = getDb();
    const [current] = await db
      .select({ groupId: techItems.groupId })
      .from(techItems)
      .where(eq(techItems.id, id));
    if (!current) throw new NotFoundError(`Tech item with id '${id}' not found.`);

    const sortOrder =
      current.groupId === data.groupId
        ? undefined
        : await nextSortOrder(db, "techItems", sql`group_id = ${data.groupId}`);

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      db
        .update(techItems)
        .set({
          ...data,
          ...(sortOrder === undefined ? {} : { sortOrder }),
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(techItems.id, techItems.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async deleteItem(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) throw new NotFoundError(`Tech item with id '${id}' not found.`);
    const [row] = await getDb()
      .delete(techItems)
      .where(eq(techItems.id, id))
      .returning({ id: techItems.id });
    if (!row) throw new NotFoundError(`Tech item with id '${id}' not found.`);
    return row;
  }
}

export const techService = new TechService();