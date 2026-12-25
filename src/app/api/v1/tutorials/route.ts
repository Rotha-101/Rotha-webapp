import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { listTutorials } from "@/lib/cms/admin-queries";
import { tutorialSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { tutorials } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, searchParams }) {
    const requestedStatus = searchParams.get("status") || "published";
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    const status = mayViewNonPublished ? requestedStatus : "published";
    return listTutorials({ status });
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: tutorialSchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [row] = await db
      .insert(tutorials)
      .values({
        title: body.title,
        slug: body.slug,
        description: body.description,
        category: body.category,
        icon: body.icon,
        coverMediaId: body.coverMediaId,
        coverUrl: body.coverUrl,
        difficulty: body.difficulty,
        status: body.status,
        sortOrder: body.sortOrder,
        updatedBy: user!.id,
      })
      .returning();

    await logAuditEvent({
      user: user!,
      action: "CREATE",
      module: "tutorials",
      recordId: row.id,
      changeSummary: `API created tutorial: ${row.title}`,
      status: "SUCCESS",
    });

    return row;
  },
});
