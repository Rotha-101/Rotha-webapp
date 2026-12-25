import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { listArticles } from "@/lib/cms/admin-queries";
import { articleSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { articles } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, searchParams }) {
    const categorySlug = searchParams.get("category") || undefined;
    const requestedStatus = searchParams.get("status") || "published";
    const limitParam = searchParams.get("limit");
    const limit = limitParam ? Math.min(Math.max(1, Number(limitParam) || 50), 200) : undefined;
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    const status = mayViewNonPublished ? requestedStatus : "published";
    return listArticles({ categorySlug, status, limit });
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: articleSchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [row] = await db
      .insert(articles)
      .values({
        ...body,
        authorId: user!.id,
        publishedAt: body.status === "published" ? new Date() : null,
        updatedBy: user!.id,
      })
      .returning();

    await logAuditEvent({
      user: user!,
      action: "CREATE",
      module: "articles",
      recordId: row.id,
      changeSummary: `API created article: ${row.title}`,
      status: "SUCCESS",
    });

    return row;
  },
});
