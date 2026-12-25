import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ActionForm } from "@/components/admin/action-form";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { TextAreaField, TextField } from "@/components/admin/fields";
import { Flash } from "@/components/admin/flash";
import { TutorialForm } from "@/components/admin/forms/knowledge-forms";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { Button } from "@/components/primitives/button";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import {
  getTutorialById,
  getTutorialWithCurriculum,
  listMedia,
} from "@/lib/cms/admin-queries";

import {
  createTutorialChapter,
  deleteTutorial,
  deleteTutorialChapter,
  updateTutorial,
} from "../../../_actions/tutorials";

export const metadata: Metadata = { title: "Edit Tutorial" };

export default async function EditTutorialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission(
    "content:write",
    `/admin/tutorials/${id}`,
  );
  if (!allowed) return <AccessDenied />;

  const [tutorial, media] = await Promise.all([getTutorialById(id), listMedia()]);
  if (!tutorial) notFound();

  const curriculum = await getTutorialWithCurriculum(tutorial.slug);
  const chapters = curriculum?.chapters ?? [];
  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${tutorial.title}`}
        description={`${tutorial.category} · ${tutorial.difficulty.toUpperCase()} · ${chapters.length} chapters`}
        back={{ href: "/admin/tutorials", label: "Tutorials" }}
        actions={
          <Button variant="secondary" asChild>
            <a href={`/tutorials/${tutorial.slug}`} target="_blank" rel="noopener noreferrer">
              View live ↗
            </a>
          </Button>
        }
      />

      <TutorialForm action={updateTutorial} tutorial={tutorial} media={media} />

      <Panel
        title={`Chapters & Lessons (${chapters.length})`}
        id="curriculum"
        description="Edit any chapter/lesson body (supports bilingual UTF-8 Khmer, Markdown, Rich HTML, Skitch SVGs, Mermaid, and KaTeX)."
      >
        {chapters.length ? (
          <ListPanel label="Chapters">
            {chapters.map((ch) => (
              <ListRow
                key={ch.id}
                href={ch.lessons[0] ? `/admin/tutorials/lessons/${ch.lessons[0].id}` : `/admin/tutorials/lessons/new?chapterId=${ch.id}`}
                title={`${ch.code ? `${ch.code} · ` : ""}${ch.title}`}
                meta={
                  ch.titleKm
                    ? `${ch.titleKm} · ${ch.lessons.length} lesson(s)`
                    : `${ch.lessons.length} lesson(s)`
                }
                actions={
                  <div className="flex flex-wrap items-center gap-2">
                    {ch.lessons.map((lesson) => (
                      <Button key={lesson.id} variant="secondary" asChild>
                        <NextLink href={`/admin/tutorials/lessons/${lesson.id}`}>
                          Edit body
                        </NextLink>
                      </Button>
                    ))}
                    <Button variant="secondary" asChild>
                      <NextLink href={`/admin/tutorials/lessons/new?chapterId=${ch.id}`}>
                        + Lesson
                      </NextLink>
                    </Button>
                    {mayDelete ? (
                      <ConfirmAction
                        action={deleteTutorialChapter}
                        fields={{ id: ch.id }}
                        triggerLabel="Delete"
                        title={`Delete chapter "${ch.title}"?`}
                        body="This deletes the chapter and all lessons inside it."
                        confirmLabel="Delete chapter"
                        pendingLabel="Deleting…"
                      />
                    ) : null}
                  </div>
                }
              />
            ))}
          </ListPanel>
        ) : null}

        <ActionForm action={createTutorialChapter} idPrefix="new-chapter">
          <input type="hidden" name="tutorialId" value={tutorial.id} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 pt-4">
            <TextField name="code" label="Code" placeholder="12" max={16} />
            <TextField name="title" label="New Chapter Title (EN)" max={160} required />
            <TextField name="titleKm" label="Khmer Title (optional)" max={220} />
            <TextField name="kicker" label="Kicker / Tag" max={160} />
            <TextField name="sortOrder" label="Sort Order" defaultValue={String(chapters.length + 1)} required />
          </div>
          <TextAreaField name="description" label="Summary (optional)" rows={2} max={400} />
          <div className="flex justify-end">
            <SubmitButton>Add chapter</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      {mayDelete ? (
        <Panel title="Delete Tutorial" id="delete-tutorial" description="Removes this tutorial and all of its chapters and lessons.">
          <ConfirmAction
            action={deleteTutorial}
            fields={{ id: tutorial.id }}
            triggerLabel="Delete tutorial"
            title={`Delete "${tutorial.title}"?`}
            body="This permanently removes the tutorial and all chapters/lessons inside it."
            confirmLabel="Delete tutorial"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
