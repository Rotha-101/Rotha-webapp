import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { listLearningResources } from "@/lib/cms/admin-queries";
import { learningResourceSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { learningResources } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ searchParams }) {
    const category = searchParams.get("category") || undefined;
    const rows = await listLearningResources();
    return category ? rows.filter((r) => r.category === category) : rows;
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: learningResourceSchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [row] = await db
      .insert(learningResources)
      .values({
        title: body.title,
        description: body.description,
        category: body.category,
        url: body.url,
        mediaId: body.mediaId,
        isFree: body.isFree,
        updatedBy: user!.id,
      })
      .returning();

    await logAuditEvent({
      user: user!,
      action: "CREATE",
      module: "resources",
      recordId: row.id,
      changeSummary: `API created resource: ${row.title}`,
      status: "SUCCESS",
    });

    return row;
  },
});
