import { eq } from "drizzle-orm";

import { NotFoundError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { getTechNewsById, getTechNewsBySlug } from "@/lib/cms/admin-queries";
import { techNewsSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { techNews } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, params }) {
    const { id } = params as { id: string };
    const row = (await getTechNewsById(id)) ?? (await getTechNewsBySlug(id));
    if (!row) throw new NotFoundError("News item not found.");
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    if (!mayViewNonPublished && row.status !== "published") {
      throw new NotFoundError("News item not found.");
    }
    return row;
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(techNewsSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id: paramId } = params as { id: string };
    const targetId = paramId || body.id;
    const db = getDb();

    const updated = await updateVersioned(() =>
      db
        .update(techNews)
        .set({
          title: body.title,
          slug: body.slug,
          summary: body.summary,
          content: body.content,
          coverMediaId: body.coverMediaId,
          category: body.category,
          sourceName: body.sourceName || null,
          sourceUrl: body.sourceUrl,
          isCuratedSummary: body.isCuratedSummary,
          featured: body.featured,
          status: body.status,
          updatedAt: new Date(),
          updatedBy: user!.id,
        })
        .where(byIdAndVersion(techNews.id, techNews.updatedAt, targetId, body.updatedAt))
        .returning(),
    );

    await logAuditEvent({
      user: user!,
      action: "UPDATE",
      module: "news",
      recordId: updated.id,
      changeSummary: `API updated news item: ${updated.title}`,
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
    const [row] = await db.delete(techNews).where(eq(techNews.id, id)).returning();
    if (!row) throw new NotFoundError("News item not found.");

    await logAuditEvent({
      user: user!,
      action: "DELETE",
      module: "news",
      recordId: id,
      changeSummary: `API deleted news item: ${row.title}`,
      status: "SUCCESS",
    });

    return { id };
  },
});
