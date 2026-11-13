import { defineApiHandler } from "@/lib/api/handler";
import { listResearchPapers } from "@/lib/cms/admin-queries";
import { researchPaperSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { researchPapers } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ searchParams }) {
    const category = searchParams.get("category") || undefined;
    const status = searchParams.get("status") || "published";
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

