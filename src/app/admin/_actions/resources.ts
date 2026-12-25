"use server";

import { eq } from "drizzle-orm";

import { logAuditEvent } from "@/lib/audit/logger";
import { defineAction } from "@/lib/cms/define-action";
import { learningResourceSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { learningResources } from "@/lib/db/schema";

export const createLearningResource = defineAction({
  permission: "content:write",
  schema: learningResourceSchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(learningResources)
      .values({
        title: data.title,
        description: data.description,
        category: data.category,
        url: data.url,
        mediaId: data.mediaId,
        isFree: data.isFree,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "resources",
      recordId: row.id,
      changeSummary: `Created resource: ${row.title}`,
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/resources/${row.id}?status=created` };
  },
});

export const updateLearningResource = defineAction({
  permission: "content:write",
  schema: withVersion(learningResourceSchema),
  async run({ user, data }) {
    const db = getDb();
    await updateVersioned(() =>
      db
        .update(learningResources)
        .set({
          title: data.title,
          description: data.description,
          category: data.category,
          url: data.url,
          mediaId: data.mediaId,
          isFree: data.isFree,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(
          byIdAndVersion(
            learningResources.id,
            learningResources.updatedAt,
            data.id,
            data.updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "resources",
      recordId: data.id,
      changeSummary: `Updated resource: ${data.title}`,
      status: "SUCCESS",
    });

    return "Resource saved.";
  },
});

export const deleteLearningResource = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .delete(learningResources)
      .where(eq(learningResources.id, data.id))
      .returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "resources",
      recordId: data.id,
      changeSummary: `Deleted resource: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/resources?status=deleted" };
  },
});
