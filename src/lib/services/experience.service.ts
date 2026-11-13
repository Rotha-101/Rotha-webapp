import "server-only";

import { eq } from "drizzle-orm";
import type { z } from "zod";

import { NotFoundError } from "@/lib/api/errors";
import { assertMedia } from "@/lib/cms/media-service";
import type { roleSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, nextSortOrder, updateVersioned } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";
import { experienceRoles, type ExperienceRoleRow } from "@/lib/db/schema";
import { isUuid } from "@/lib/cms/admin-queries";

export type RoleInput = z.infer<typeof roleSchema>;

export class ExperienceService {
  async listRoles(): Promise<ExperienceRoleRow[]> {
    return getDb()
      .select()
      .from(experienceRoles)
      .orderBy(experienceRoles.sortOrder, experienceRoles.createdAt);
  }

  async getRole(id: string): Promise<ExperienceRoleRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Experience role with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .select()
      .from(experienceRoles)
      .where(eq(experienceRoles.id, id));
    if (!row) {
      throw new NotFoundError(`Experience role with id '${id}' not found.`);
    }
    return row;
  }

  async createRole(data: RoleInput, userId: string): Promise<ExperienceRoleRow> {
    await assertMedia(data.logoMediaId, "logoMediaId");
    const db = getDb();
    const [row] = await db
      .insert(experienceRoles)
      .values({
        ...data,
        sortOrder: await nextSortOrder(db, "experience"),
        updatedBy: userId,
      })
      .returning();
    return row;
  }

  async updateRole(
    id: string,
    data: RoleInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<ExperienceRoleRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Experience role with id '${id}' not found.`);
    }
    await assertMedia(data.logoMediaId, "logoMediaId");

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      getDb()
        .update(experienceRoles)
        .set({
          ...data,
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(experienceRoles.id, experienceRoles.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async deleteRole(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Experience role with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .delete(experienceRoles)
      .where(eq(experienceRoles.id, id))
      .returning({ id: experienceRoles.id });

    if (!row) {
      throw new NotFoundError(`Experience role with id '${id}' not found.`);
    }
    return row;
  }
}

export const experienceService = new ExperienceService();