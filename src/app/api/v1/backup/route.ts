import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import { getDb } from "@/lib/db";
import * as t from "@/lib/db/schema";

export const dynamic = "force-dynamic";

// Full content backup export for administrators. Deliberately excludes auth
// tables (users.passwordHash, sessions, loginAttempts) so secrets never leave
// the database.
export const GET = defineApiHandler({
  permission: "settings:write",
  async handler({ user }) {
    const db = getDb();
    const [
      settings,
      capabilityRows,
      projectRows,
      roleRows,
      testimonialRows,
      faqRows,
      techGroupRows,
      techItemRows,
      trustMarkRows,
      articleCategoryRows,
      articleRows,
      tutorialRows,
      tutorialChapterRows,
      newsRows,
      resourceRows,
      researchRows,
      mediaRows,
    ] = await Promise.all([
      db.select().from(t.siteSettings),
      db.select().from(t.capabilities),
      db.select().from(t.projects),
      db.select().from(t.experienceRoles),
      db.select().from(t.testimonials),
      db.select().from(t.faqItems),
      db.select().from(t.techGroups),
      db.select().from(t.techItems),
      db.select().from(t.trustMarks),
      db.select().from(t.articleCategories),
      db.select().from(t.articles),
      db.select().from(t.tutorials),
      db.select().from(t.tutorialChapters),
      db.select().from(t.techNews),
      db.select().from(t.learningResources),
      db.select().from(t.researchPapers),
      db.select().from(t.media),
    ]);

    const exportedAt = new Date().toISOString();
    const filename = `chearotha-cms-backup-${exportedAt.slice(0, 10)}.json`;

    await logAuditEvent({
      user: user!,
      action: "BACKUP_EXPORT",
      module: "settings",
      changeSummary: `Exported CMS JSON backup (${filename})`,
      status: "SUCCESS",
    });

    const payload = {
      schemaVersion: 1,
      exportedAt,
      exportedBy: user!.email,
      data: {
        siteSettings: settings,
        capabilities: capabilityRows,
        projects: projectRows,
        experienceRoles: roleRows,
        testimonials: testimonialRows,
        faqItems: faqRows,
        techGroups: techGroupRows,
        techItems: techItemRows,
        trustMarks: trustMarkRows,
        articleCategories: articleCategoryRows,
        articles: articleRows,
        tutorials: tutorialRows,
        tutorialChapters: tutorialChapterRows,
        techNews: newsRows,
        learningResources: resourceRows,
        researchPapers: researchRows,
        media: mediaRows,
      },
    };

    return new Response(JSON.stringify(payload, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  },
});
