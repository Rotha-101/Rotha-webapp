import { eq } from "drizzle-orm";

import { NotFoundError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { getCapabilityById } from "@/lib/cms/admin-queries";
import { capabilitySchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { capabilities } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, params }) {
    const { id } = params as { id: string };
    const row = await getCapabilityById(id);
    if (!row) throw new NotFoundError("Service not found.");
    const mayViewHidden = Boolean(user && can(user.role, "content:write"));
    if (!mayViewHidden && !row.isVisible) {
      throw new NotFoundError("Service not found.");
    }
    return row;
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(capabilitySchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id: paramId } = params as { id: string };
    const targetId = paramId || body.id;
    const db = getDb();

    const updated = await updateVersioned(() =>
      db
        .update(capabilities)
        .set({
          slug: body.slug,
          title: body.title,
          titleKm: body.titleKm || null,
          body: body.body,
          bodyKm: body.bodyKm || null,
          icon: body.icon,
          href: body.href,
          isVisible: body.isVisible,
          sortOrder: body.sortOrder,
          updatedAt: new Date(),
          updatedBy: user!.id,
        })
        .where(
          byIdAndVersion(
            capabilities.id,
            capabilities.updatedAt,
            targetId,
            body.updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user: user!,
      action: "UPDATE",
      module: "services",
      recordId: updated.id,
      changeSummary: `API updated service: ${updated.title}`,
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
    const [row] = await db
      .delete(capabilities)
      .where(eq(capabilities.id, id))
      .returning();
    if (!row) throw new NotFoundError("Service not found.");

    await logAuditEvent({
      user: user!,
      action: "DELETE",
      module: "services",
      recordId: id,
      changeSummary: `API deleted service: ${row.title}`,
      status: "SUCCESS",
    });

    return { id };
  },
});
