"use server";

import { eq } from "drizzle-orm";

import { logAuditEvent } from "@/lib/audit/logger";
import { defineAction } from "@/lib/cms/define-action";
import {
  tutorialChapterSchema,
  tutorialLessonSchema,
  tutorialSchema,
} from "@/lib/cms/schemas";
import { byIdAndVersion, updateVersioned } from "@/lib/cms/sortable";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { tutorialChapters, tutorialLessons, tutorials } from "@/lib/db/schema";
import { sanitizeBookHtml } from "@/lib/tutorials/sanitize-html";

// ------------------------------------------------------------------ tutorials

export const createTutorial = defineAction({
  permission: "content:write",
  schema: tutorialSchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(tutorials)
      .values({
        title: data.title,
        slug: data.slug,
        description: data.description,
        category: data.category,
        icon: data.icon,
        coverMediaId: data.coverMediaId,
        coverUrl: data.coverUrl,
        difficulty: data.difficulty,
        status: data.status,
        sortOrder: data.sortOrder,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "tutorials",
      recordId: row.id,
      changeSummary: `Created tutorial: ${row.title}`,
      details: { slug: row.slug, category: row.category },
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/tutorials/${row.id}?status=created` };
  },
});

export const updateTutorial = defineAction({
  permission: "content:write",
  schema: withVersion(tutorialSchema),
  async run({ user, data }) {
    const db = getDb();
    await updateVersioned(() =>
      db
        .update(tutorials)
        .set({
          title: data.title,
          slug: data.slug,
          description: data.description,
          category: data.category,
          icon: data.icon,
          coverMediaId: data.coverMediaId,
          coverUrl: data.coverUrl,
          difficulty: data.difficulty,
          status: data.status,
          sortOrder: data.sortOrder,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(byIdAndVersion(tutorials.id, tutorials.updatedAt, data.id, data.updatedAt))
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "tutorials",
      recordId: data.id,
      changeSummary: `Updated tutorial: ${data.title}`,
      details: { slug: data.slug, category: data.category, status: data.status },
      status: "SUCCESS",
    });

    return "Tutorial saved.";
  },
});

export const deleteTutorial = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db.delete(tutorials).where(eq(tutorials.id, data.id)).returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "tutorials",
      recordId: data.id,
      changeSummary: `Deleted tutorial: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/tutorials?status=deleted" };
  },
});

// ------------------------------------------------------------------ chapters

export const createTutorialChapter = defineAction({
  permission: "content:write",
  schema: tutorialChapterSchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .insert(tutorialChapters)
      .values({
        tutorialId: data.tutorialId,
        code: data.code || null,
        title: data.title,
        titleKm: data.titleKm || null,
        kicker: data.kicker || null,
        description: data.description || null,
        sortOrder: data.sortOrder,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "tutorials",
      recordId: row.id,
      changeSummary: `Created tutorial chapter: ${row.title}`,
      status: "SUCCESS",
    });

    return "Chapter added.";
  },
});

export const deleteTutorialChapter = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .delete(tutorialChapters)
      .where(eq(tutorialChapters.id, data.id))
      .returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "tutorials",
      recordId: data.id,
      changeSummary: `Deleted tutorial chapter: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return "Chapter deleted.";
  },
});

// ------------------------------------------------------------------ lessons

export const createTutorialLesson = defineAction({
  permission: "content:write",
  schema: tutorialLessonSchema,
  async run({ user, data }) {
    const db = getDb();
    const safeContent =
      data.contentFormat === "html" ? sanitizeBookHtml(data.content) : data.content;
    const [row] = await db
      .insert(tutorialLessons)
      .values({
        chapterId: data.chapterId,
        title: data.title,
        titleKm: data.titleKm || null,
        slug: data.slug,
        content: safeContent,
        contentFormat: data.contentFormat,
        readingMinutes: data.readingMinutes,
        codeSnippet: data.codeSnippet || null,
        language: data.language,
        expectedOutput: data.expectedOutput || null,
        isInteractive: data.isInteractive,
        status: data.status,
        sortOrder: data.sortOrder,
        updatedBy: user.id,
      })
      .returning();

    await logAuditEvent({
      user,
      action: "Create",
      module: "tutorials",
      recordId: row.id,
      changeSummary: `Created lesson: ${row.title}`,
      status: "SUCCESS",
    });

    return { redirectTo: `/admin/tutorials/lessons/${row.id}?status=created` };
  },
});

export const updateTutorialLesson = defineAction({
  permission: "content:write",
  schema: withVersion(tutorialLessonSchema),
  async run({ user, data }) {
    const db = getDb();
    const safeContent =
      data.contentFormat === "html" ? sanitizeBookHtml(data.content) : data.content;
    await updateVersioned(() =>
      db
        .update(tutorialLessons)
        .set({
          chapterId: data.chapterId,
          title: data.title,
          titleKm: data.titleKm || null,
          slug: data.slug,
          content: safeContent,
          contentFormat: data.contentFormat,
          readingMinutes: data.readingMinutes,
          codeSnippet: data.codeSnippet || null,
          language: data.language,
          expectedOutput: data.expectedOutput || null,
          isInteractive: data.isInteractive,
          status: data.status,
          sortOrder: data.sortOrder,
          updatedAt: new Date(),
          updatedBy: user.id,
        })
        .where(
          byIdAndVersion(
            tutorialLessons.id,
            tutorialLessons.updatedAt,
            data.id,
            data.updatedAt,
          ),
        )
        .returning(),
    );

    await logAuditEvent({
      user,
      action: "Update",
      module: "tutorials",
      recordId: data.id,
      changeSummary: `Updated lesson: ${data.title}`,
      status: "SUCCESS",
    });

    return "Chapter/lesson saved.";
  },
});

export const deleteTutorialLesson = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ user, data }) {
    const db = getDb();
    const [row] = await db
      .delete(tutorialLessons)
      .where(eq(tutorialLessons.id, data.id))
      .returning();

    await logAuditEvent({
      user,
      action: "Delete",
      module: "tutorials",
      recordId: data.id,
      changeSummary: `Deleted lesson: ${row?.title || data.id}`,
      status: "SUCCESS",
    });

    return { redirectTo: "/admin/tutorials?status=deleted" };
  },
});
