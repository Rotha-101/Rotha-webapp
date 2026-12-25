import { eq } from "drizzle-orm";

import { NotFoundError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { getArticleById, getArticleBySlug } from "@/lib/cms/admin-queries";
import { articleSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { articles } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, params }) {
    const { id } = params as { id: string };
    const row = (await getArticleById(id)) ?? (await getArticleBySlug(id));
    if (!row) throw new NotFoundError("Article not found.");
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    if (!mayViewNonPublished && row.status !== "published") {
      throw new NotFoundError("Article not found.");
    }
    return row;
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(articleSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id: paramId } = params as { id: string };
    const { updatedAt, id: bodyId, ...fields } = body;
    const targetId = paramId || bodyId;
    const db = getDb();

    const [existing] = await db
      .select({ publishedAt: articles.publishedAt })
      .from(articles)
      .where(eq(articles.id, targetId));
    if (!existing) throw new NotFoundError("Article not found.");

    const updated = await updateVersioned(() =>
      db
        .update(articles)
        .set({
          ...fields,
          publishedAt:
            fields.status === "published"
              ? existing.publishedAt ?? new Date()
              : existing.publishedAt ?? null,
          updatedAt: new Date(),
          updatedBy: user!.id,
        })
        .where(byIdAndVersion(articles.id, articles.updatedAt, targetId, updatedAt))
        .returning(),
    );

    await logAuditEvent({
      user: user!,
      action: "UPDATE",
      module: "articles",
      recordId: updated.id,
      changeSummary: `API updated article: ${updated.title}`,
      status: "SUCCESS",
    });

    return updated;
  },
});

export const DELETE = defineApiHandler({
  permission: "content:delete",
  revalidate: true,
  async handler({ user, params }) {
    const { id } = params as { id: string };
    const db = getDb();
    const [row] = await db.delete(articles).where(eq(articles.id, id)).returning();
    if (!row) throw new NotFoundError("Article not found.");

    await logAuditEvent({
      user: user!,
      action: "DELETE",
      module: "articles",
      recordId: id,
      changeSummary: `API deleted article: ${row.title}`,
      status: "SUCCESS",
    });

    return { id };
  },
});
