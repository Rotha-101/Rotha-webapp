import { eq } from "drizzle-orm";

import { NotFoundError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { can } from "@/lib/auth/permissions";
import { getTutorialById, getTutorialWithCurriculum } from "@/lib/cms/admin-queries";
import { tutorialSchema } from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { tutorials } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, params }) {
    const { id } = params as { id: string };
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    const byId = await getTutorialById(id);
    if (byId) {
      if (!mayViewNonPublished && byId.status !== "published") {
        throw new NotFoundError("Tutorial not found.");
      }
      return getTutorialWithCurriculum(byId.slug, {
        publishedOnly: !mayViewNonPublished,
      });
    }
    const bySlug = await getTutorialWithCurriculum(id, {
      publishedOnly: !mayViewNonPublished,
    });
    if (!bySlug) throw new NotFoundError("Tutorial not found.");
    return bySlug;
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(tutorialSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id: paramId } = params as { id: string };
    const targetId = paramId || body.id;
    const db = getDb();

    const updated = await updateVersioned(() =>
      db
        .update(tutorials)
        .set({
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
          updatedAt: new Date(),
          updatedBy: user!.id,
        })
        .where(byIdAndVersion(tutorials.id, tutorials.updatedAt, targetId, body.updatedAt))
        .returning(),
    );

    await logAuditEvent({
      user: user!,
      action: "UPDATE",
      module: "tutorials",
      recordId: updated.id,
      changeSummary: `API updated tutorial: ${updated.title}`,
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
    const [row] = await db.delete(tutorials).where(eq(tutorials.id, id)).returning();
    if (!row) throw new NotFoundError("Tutorial not found.");

    await logAuditEvent({
      user: user!,
      action: "DELETE",
      module: "tutorials",
      recordId: id,
      changeSummary: `API deleted tutorial: ${row.title}`,
      status: "SUCCESS",
    });

    return { id };
  },
});
