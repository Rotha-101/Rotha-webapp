"use server";

import { eq } from "drizzle-orm";

import { logAuditEvent } from "@/lib/audit/logger";
import { defineAction } from "@/lib/cms/define-action";
import { articleCategorySchema, articleSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { articleCategories, articles } from "@/lib/db/schema";

export const createArticle = defineAction({
  permission: "content:write",
  schema: articleSchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(articles)
      .values({
        ...data,
        authorId: user.id,
        publishedAt: data.status === "published" ? new Date() : null,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "articles",
      recordId: row.id,
      changeSummary: `Created article: ${row.title}`,
      details: { slug: row.slug, status: row.status },
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/articles/${row.id}?status=created` };
  },
});

export const updateArticle = defineAction({
  permission: "content:write",
  schema: withVersion(articleSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    const db = getDb();

    const [existing] = await db
      .select({ publishedAt: articles.publishedAt })
      .from(articles)
      .where(eq(articles.id, id));

    await updateVersioned(() =>
      db
        .update(articles)
        .set({
          ...fields,
          publishedAt:
            fields.status === "published"
              ? existing?.publishedAt ?? new Date()
              : existing?.publishedAt ?? null,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(byIdAndVersion(articles.id, articles.updatedAt, id, updatedAt))
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "articles",
      recordId: id,
      changeSummary: `Updated article: ${fields.title}`,
      details: { slug: fields.slug, status: fields.status },
      status: "SUCCESS",
    });

    return "Article saved.";
  },
});

export const deleteArticle = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db.delete(articles).where(eq(articles.id, data.id)).returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "articles",
      recordId: data.id,
      changeSummary: `Deleted article: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/articles?status=deleted" };
  },
});

export const createArticleCategory = defineAction({
  permission: "content:write",
  schema: articleCategorySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(articleCategories)
      .values({
        name: data.name,
        slug: data.slug,
        description: data.description || null,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "articles",
      recordId: row.id,
      changeSummary: `Created article category: ${row.name}`,
      status: "SUCCESS",
    });

    return "Category created.";
  },
});

export const deleteArticleCategory = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .delete(articleCategories)
      .where(eq(articleCategories.id, data.id))
      .returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "articles",
      recordId: data.id,
      changeSummary: `Deleted article category: ${row?.name || data.id}`,
      status: "SUCCESS",
    });

    return "Category deleted.";
  },
});
