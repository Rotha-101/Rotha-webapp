import { eq } from "drizzle-orm";

import { NotFoundError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { getLearningResourceById } from "@/lib/cms/admin-queries";
import { learningResourceSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { learningResources } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    const row = await getLearningResourceById(id);
    if (!row) throw new NotFoundError("Resource not found.");
    return row;
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(learningResourceSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id: paramId } = params as { id: string };
    const targetId = paramId || body.id;
    const db = getDb();

    const updated = await updateVersioned(() =>
      db
        .update(learningResources)
        .set({
          title: body.title,
          description: body.description,
          category: body.category,
          url: body.url,
          mediaId: body.mediaId,
          isFree: body.isFree,
          updatedAt: new Date(),
          updatedBy: user!.id,
        })
        .where(
          byIdAndVersion(
            learningResources.id,
            learningResources.updatedAt,
            targetId,
            body.updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user: user!,
      action: "UPDATE",
      module: "resources",
      recordId: updated.id,
      changeSummary: `API updated resource: ${updated.title}`,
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
      .delete(learningResources)
      .where(eq(learningResources.id, id))
      .returning();
    if (!row) throw new NotFoundError("Resource not found.");

    await logAuditEvent({
      user: user!,
      action: "DELETE",
      module: "resources",
      recordId: id,
      changeSummary: `API deleted resource: ${row.title}`,
      status: "SUCCESS",
    });

    return { id };
  },
});
