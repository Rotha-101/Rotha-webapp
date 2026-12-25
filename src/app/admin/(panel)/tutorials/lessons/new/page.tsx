import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TutorialLessonForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { getTutorialChapterById } from "@/lib/cms/admin-queries";

import { createTutorialLesson } from "../../../../_actions/tutorials";

export const metadata: Metadata = { title: "New Tutorial Lesson" };

export default async function NewTutorialLessonPage({
  searchParams,
}: {
  searchParams: Promise<{ chapterId?: string }>;
}) {
  const { allowed } = await requirePagePermission(
    "content:write",
    "/admin/tutorials/lessons/new",
  );
  if (!allowed) return <AccessDenied />;

  const { chapterId } = await searchParams;
  if (!chapterId) notFound();
  const chapter = await getTutorialChapterById(chapterId);
  if (!chapter) notFound();

  return (
    <>
      <PageHeader
        title={`New Lesson in ${chapter.title}`}
        back={{ href: `/admin/tutorials/${chapter.tutorialId}`, label: "Tutorial" }}
      />
      <TutorialLessonForm action={createTutorialLesson} chapterId={chapter.id} />
    </>
  );
}
