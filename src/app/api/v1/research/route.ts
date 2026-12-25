import { defineApiHandler } from "@/lib/api/handler";
import { can } from "@/lib/auth/permissions";
import { listResearchPapers } from "@/lib/cms/admin-queries";
import { researchPaperSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { researchPapers } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "optional",
  async handler({ user, searchParams }) {
    const category = searchParams.get("category") || undefined;
    const requestedStatus = searchParams.get("status") || "published";
    // Only authenticated editors/admins may inspect draft or archived papers.
    const mayViewNonPublished = Boolean(user && can(user.role, "content:write"));
    const status = mayViewNonPublished ? requestedStatus : "published";
    return listResearchPapers({ category, status });
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: researchPaperSchema,
  revalidate: true,
  async handler({ user, body }) {
    const db = getDb();
    const [paper] = await db
      .insert(researchPapers)
      .values({
        ...body,
        updatedBy: user!.id,
      })
      .returning();
    return paper;
  },
});
