import { eq } from "drizzle-orm";

import { NotFoundError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import {
  getResearchPaperById,
  getResearchPaperBySlug,
  isUuid,
} from "@/lib/cms/admin-queries";
import { researchPaperSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { researchPapers } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, params }) {
    const { id } = params as { id: string };
    const row = isUuid(id)
      ? await getResearchPaperById(id)
      : await getResearchPaperBySlug(id);
    if (!row) throw new NotFoundError("Research paper not found.");
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    if (!mayViewNonPublished && row.status !== "published") {
      throw new NotFoundError("Research paper not found.");
    }
    return row;
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(researchPaperSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id: paramId } = params as { id: string };
    const { id: bodyId, updatedAt, ...fields } = body;
    const targetId = paramId || bodyId;
    const db = getDb();

    const updated = await updateVersioned(() =>
      db
        .update(researchPapers)
        .set({
          ...fields,
          updatedAt: new Date(),
          updatedBy: user!.id,
        })
        .where(
          byIdAndVersion(
            researchPapers.id,
            researchPapers.updatedAt,
            targetId,
            updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user: user!,
      action: "UPDATE",
      module: "research",
      recordId: updated.id,
      changeSummary: `API updated research paper: ${updated.title}`,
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
      .delete(researchPapers)
      .where(eq(researchPapers.id, id))
      .returning();
    if (!row) throw new NotFoundError("Research paper not found.");

    await logAuditEvent({
      user: user!,
      action: "DELETE",
      module: "research",
      recordId: id,
      changeSummary: `API deleted research paper: ${row.title}`,
      status: "SUCCESS",
    });

    return { id };
  },
});
