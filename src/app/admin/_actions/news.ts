"use server";

import { eq } from "drizzle-orm";

import { logAuditEvent } from "@/lib/audit/logger";
import { defineAction } from "@/lib/cms/define-action";
import { techNewsSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { techNews } from "@/lib/db/schema";

export const createTechNews = defineAction({
  permission: "content:write",
  schema: techNewsSchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(techNews)
      .values({
        ...data,
        sourceName: data.sourceName || null,
        publishedAt: new Date(),
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "news",
      recordId: row.id,
      changeSummary: `Created news item: ${row.title}`,
      details: { slug: row.slug, status: row.status },
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/news/${row.id}?status=created` };
  },
});

export const updateTechNews = defineAction({
  permission: "content:write",
  schema: withVersion(techNewsSchema),
  async run({ user, data }) {
    const db = getDb();
    await updateVersioned(() =>
      db
        .update(techNews)
        .set({
          title: data.title,
          slug: data.slug,
          summary: data.summary,
          content: data.content,
          coverMediaId: data.coverMediaId,
          category: data.category,
          sourceName: data.sourceName || null,
          sourceUrl: data.sourceUrl,
          isCuratedSummary: data.isCuratedSummary,
          featured: data.featured,
          status: data.status,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(byIdAndVersion(techNews.id, techNews.updatedAt, data.id, data.updatedAt))
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "news",
      recordId: data.id,
      changeSummary: `Updated news item: ${data.title}`,
      details: { slug: data.slug, status: data.status },
      status: "SUCCESS",
    });

    return "News item saved.";
  },
});

export const deleteTechNews = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db.delete(techNews).where(eq(techNews.id, data.id)).returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "news",
      recordId: data.id,
      changeSummary: `Deleted news item: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/news?status=deleted" };
  },
});
