import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { listArticleCategories } from "@/lib/cms/admin-queries";
import { articleCategorySchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { articleCategories } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    return listArticleCategories();
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: articleCategorySchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [row] = await db
      .insert(articleCategories)
      .values({
        name: body.name,
        slug: body.slug,
        description: body.description || null,
        updatedBy: user!.id,
      })
      .returning();

    await logAuditEvent({
      user: user!,
      action: "CREATE",
      module: "articles",
      recordId: row.id,
      changeSummary: `API created article category: ${row.name}`,
      status: "SUCCESS",
    });

    return row;
  },
});
