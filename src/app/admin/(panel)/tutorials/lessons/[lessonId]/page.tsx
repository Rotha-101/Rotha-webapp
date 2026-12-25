import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { TutorialLessonForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import {
  getTutorialChapterById,
  getTutorialLessonById,
} from "@/lib/cms/admin-queries";

import {
  deleteTutorialLesson,
  updateTutorialLesson,
} from "../../../../_actions/tutorials";

export const metadata: Metadata = { title: "Edit Chapter Content" };

export default async function EditTutorialLessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const { user, allowed } = await requirePagePermission(
    "content:write",
    `/admin/tutorials/lessons/${lessonId}`,
  );
  if (!allowed) return <AccessDenied />;

  const lesson = await getTutorialLessonById(lessonId);
  if (!lesson) notFound();

  const chapter = await getTutorialChapterById(lesson.chapterId);
  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${lesson.title}`}
        description={`Format: ${lesson.contentFormat.toUpperCase()} · ${lesson.readingMinutes} min read`}
        back={
          chapter
            ? { href: `/admin/tutorials/${chapter.tutorialId}`, label: "Tutorial" }
            : { href: "/admin/tutorials", label: "Tutorials" }
        }
      />

      <TutorialLessonForm
        action={updateTutorialLesson}
        lesson={lesson}
        chapterId={lesson.chapterId}
      />

      {mayDelete ? (
        <Panel title="Delete Lesson" id="delete-lesson">
          <ConfirmAction
            action={deleteTutorialLesson}
            fields={{ id: lesson.id }}
            triggerLabel="Delete lesson"
            title={`Delete "${lesson.title}"?`}
            body="This permanently removes this chapter/lesson body."
            confirmLabel="Delete lesson"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
