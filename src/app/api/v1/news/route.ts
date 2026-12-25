import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { listTechNews } from "@/lib/cms/admin-queries";
import { techNewsSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { techNews } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, searchParams }) {
    const requestedStatus = searchParams.get("status") || "published";
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    const status = mayViewNonPublished ? requestedStatus : "published";
    return listTechNews({ status });
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: techNewsSchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [row] = await db
      .insert(techNews)
      .values({
        ...body,
        sourceName: body.sourceName || null,
        publishedAt: new Date(),
        updatedBy: user!.id,
      })
      .returning();

    await logAuditEvent({
      user: user!,
      action: "CREATE",
      module: "news",
      recordId: row.id,
      changeSummary: `API created news item: ${row.title}`,
      status: "SUCCESS",
    });

    return row;
  },
});
