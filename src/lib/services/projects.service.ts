import "server-only";

import { count, eq } from "drizzle-orm";
import type { z } from "zod";

import { ConflictError, NotFoundError } from "@/lib/api/errors";
import { assertMedia } from "@/lib/cms/media-service";
import type { projectSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, nextSortOrder, updateVersioned } from "@/lib/cms/sortable";
import { getDb } from "@/lib/db";
import { projects, type ProjectRow } from "@/lib/db/schema";
import { isUuid } from "@/lib/cms/admin-queries";

export type ProjectInput = z.infer<typeof projectSchema>;

export class ProjectsService {
  async listProjects(): Promise<ProjectRow[]> {
    return getDb()
      .select()
      .from(projects)
      .orderBy(projects.sortOrder, projects.createdAt);
  }

  async getProject(id: string): Promise<ProjectRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Project with id '${id}' not found.`);
    }
    const [row] = await getDb()
      .select()
      .from(projects)
      .where(eq(projects.id, id));
    if (!row) {
      throw new NotFoundError(`Project with id '${id}' not found.`);
    }
    return row;
  }

  async createProject(data: ProjectInput, userId: string): Promise<ProjectRow> {
    await assertMedia(data.screenshotMediaId, "screenshotMediaId", { raster: true });

    const db = getDb();
    return db.transaction(async (tx) => {
      const [{ n }] = await tx.select({ n: count() }).from(projects);
      const [row] = await tx
        .insert(projects)
        .values({
          ...data,
          featured: n === 0,
          sortOrder: await nextSortOrder(tx, "projects"),
          updatedBy: userId,
        })
        .returning();
      return row;
    });
  }

  async updateProject(
    id: string,
    data: ProjectInput,
    updatedAt: string | Date,
    userId: string,
  ): Promise<ProjectRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Project with id '${id}' not found.`);
    }
    await assertMedia(data.screenshotMediaId, "screenshotMediaId", { raster: true });

    const openedAt = typeof updatedAt === "string" ? updatedAt : updatedAt.toISOString();

    const row = await updateVersioned(() =>
      getDb()
        .update(projects)
        .set({
          ...data,
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(byIdAndVersion(projects.id, projects.updatedAt, id, openedAt))
        .returning(),
    );

    return row;
  }

  async setFeaturedProject(id: string, userId: string): Promise<ProjectRow> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Project with id '${id}' not found.`);
    }

    const db = getDb();
    return db.transaction(async (tx) => {
      const [target] = await tx
        .select()
        .from(projects)
        .where(eq(projects.id, id));
      if (!target) {
        throw new NotFoundError(`Project with id '${id}' not found.`);
      }

      // Clear existing featured project
      await tx
        .update(projects)
        .set({ featured: false })
        .where(eq(projects.featured, true));

      const [updated] = await tx
        .update(projects)
        .set({
          featured: true,
          updatedAt: new Date(),
          updatedBy: userId,
        })
        .where(eq(projects.id, id))
        .returning();

      return updated;
    });
  }

  async deleteProject(id: string): Promise<{ id: string }> {
    if (!isUuid(id)) {
      throw new NotFoundError(`Project with id '${id}' not found.`);
    }

    const db = getDb();
    const [row] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id));

    if (!row) {
      throw new NotFoundError(`Project with id '${id}' not found.`);
    }

    if (row.featured) {
      throw new ConflictError(
        "Cannot delete the featured project. Feature another project first.",
      );
    }

    await db.delete(projects).where(eq(projects.id, id));
    return { id };
  }
}

export const projectsService = new ProjectsService();