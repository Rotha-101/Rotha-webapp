"use server";

import { eq } from "drizzle-orm";

import { defineAction } from "@/lib/cms/define-action";
import { researchPaperSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { researchPapers } from "@/lib/db/schema";
import { logAuditEvent } from "@/lib/audit/logger";

export const createResearchPaper = defineAction({
  permission: "content:write",
  schema: researchPaperSchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(researchPapers)
      .values({
        ...data,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "research",
      recordId: row.id,
      changeSummary: `Created research paper: ${row.title}`,
      details: { slug: row.slug, category: row.category, status: row.status },
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/research/${row.id}?status=created` };
  },
});

export const updateResearchPaper = defineAction({
  permission: "content:write",
  schema: withVersion(researchPaperSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    const db = getDb();

    await updateVersioned(() =>
      db
        .update(researchPapers)
        .set({
          ...fields,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(
          byIdAndVersion(
            researchPapers.id,
            researchPapers.updatedAt,
            id,
            updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "research",
      recordId: id,
      changeSummary: `Updated research paper: ${fields.title}`,
      details: { slug: fields.slug, category: fields.category, status: fields.status },
      status: "SUCCESS",
    });

    return "Research paper saved successfully.";
  },
});

export const deleteResearchPaper = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .delete(researchPapers)
      .where(eq(researchPapers.id, data.id))
      .returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "research",
      recordId: data.id,
      changeSummary: `Deleted research paper: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/research?status=deleted" };
  },
});
