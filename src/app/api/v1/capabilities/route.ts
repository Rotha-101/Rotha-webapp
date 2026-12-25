import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { listCapabilities } from "@/lib/cms/admin-queries";
import { capabilitySchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { capabilities } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user }) {
    const rows = await listCapabilities();
    const mayViewHidden = Boolean(user && can(user.role, "content:write"));
    return mayViewHidden ? rows : rows.filter((r) => r.isVisible);
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: capabilitySchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [row] = await db
      .insert(capabilities)
      .values({
        slug: body.slug,
        title: body.title,
        titleKm: body.titleKm || null,
        body: body.body,
        bodyKm: body.bodyKm || null,
        icon: body.icon,
        href: body.href,
        isVisible: body.isVisible,
        sortOrder: body.sortOrder,
        updatedBy: user!.id,
      })
      .returning();

    await logAuditEvent({
      user: user!,
      action: "CREATE",
      module: "services",
      recordId: row.id,
      changeSummary: `API created service: ${row.title}`,
      status: "SUCCESS",
    });

    return row;
  },
});
