import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronRightIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NextLink from "next/link";

import { CodeBlock } from "@/components/primitives/code-block";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { QuizIsland, type QuizQuestion } from "@/components/islands/quiz-island";
import * as tokens from "@/design/tokens";
import { getTutorialWithCurriculum } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lesson?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getTutorialWithCurriculum(slug);
  if (!data) return { title: "Tutorial Not Found" };

  return {
    title: `${data.tutorial.title} — Interactive Tutorial | Chea Rotha`,
    description: data.tutorial.description,
  };
}

export default async function TutorialReaderPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolvedParams = searchParams ? await searchParams : {};
  const activeLessonSlug = resolvedParams.lesson || "";

  const data = await getTutorialWithCurriculum(slug);
  if (!data) notFound();

  const { tutorial, chapters } = data;

  // Flatten lessons for navigation
  const allLessons = chapters.flatMap((c) => c.lessons);
  const activeLesson =
    allLessons.find((l) => l.slug === activeLessonSlug) || allLessons[0];

  const currentIndex = allLessons.findIndex((l) => l.id === activeLesson?.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-8 flex flex-col gap-8">
        {/* Top Breadcrumb & Title */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <NextLink
            href="/tutorials"
            className={cn(
              "inline-flex items-center gap-2",
              tokens.overrides["card-meta"],
              tokens.overrides["link-hover"],
            )}
          >
            <Icon icon={ArrowLeftIcon} />
            Back to Tutorials
          </NextLink>

          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>{tutorial.category}</span>
            <span className="capitalize text-xs text-neutral-500">
              Level: {tutorial.difficulty}
            </span>
          </div>
        </div>

        {/* W3Schools Split View: Sidebar + Lesson Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Chapters & Lessons Sidebar (4 cols) */}
          <aside className="lg:col-span-4 sticky top-24 flex flex-col gap-4 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 bg-neutral-50/50 dark:bg-neutral-900/30">
            <div className="flex flex-col gap-1 pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <span className={tokens.overrides["badge-code"]}>TUTORIAL CURRICULUM</span>
              <h2 className={cn(tokens.typography["title-md"], tokens.overrides["text-ink"])}>
                {tutorial.title}
              </h2>
            </div>

            <nav aria-label="Lessons navigation" className="flex flex-col gap-5 max-h-96 overflow-y-auto pr-1">
              {chapters.map((ch) => (
                <div key={ch.id} className="flex flex-col gap-2">
                  <span className={cn(tokens.overrides["card-meta"], tokens.overrides["count-strong"])}>
                    {ch.title}
                  </span>
                  <ul role="list" className="flex flex-col gap-1 pl-2 border-l-2 border-neutral-200 dark:border-neutral-800">
                    {ch.lessons.map((lesson) => {
                      const isActive = lesson.id === activeLesson?.id;
                      return (
                        <li key={lesson.id}>
                          <NextLink
                            href={`/tutorials/${tutorial.slug}?lesson=${lesson.slug}`}
                            className={cn(
                              "flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                              isActive
                                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                                : tokens.overrides["button-secondary-hover"],
                            )}
                          >
                            <span className="truncate">{lesson.title}</span>
                            {isActive ? <Icon icon={ChevronRightIcon} size="sm" /> : null}
                          </NextLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* Right Column: Active Lesson Workspace (8 cols) */}
          <main className="lg:col-span-8 flex flex-col gap-6">
            {activeLesson ? (
              <div className="flex flex-col gap-6">
                {/* Lesson Header */}
                <div className="flex flex-col gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className={tokens.overrides["badge-code"]}>
                      LESSON {currentIndex + 1} OF {allLessons.length}
                    </span>
                    <span className={tokens.overrides["badge-success"]}>Interactive</span>
                  </div>
                  <Text as="h1" variant="display-sm">
                    {activeLesson.title}
                  </Text>
                </div>

                {/* Lesson Content Explanation */}
                <div className="flex flex-col gap-4 text-neutral-800 dark:text-neutral-200 leading-relaxed text-base sm:text-lg">
                  <p className="whitespace-pre-wrap">{activeLesson.content}</p>
                </div>

                {/* Live Code Snippet & Output */}
                {activeLesson.codeSnippet ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className={cn(tokens.typography["title-sm"], tokens.overrides["text-ink"])}>
                        Example Code ({activeLesson.language}):
                      </span>
                    </div>
                    <CodeBlock
                      code={activeLesson.codeSnippet}
                      language={activeLesson.language}
                      title={`${activeLesson.title} Example`}
                      expectedOutput={activeLesson.expectedOutput}
                    />
                  </div>
                ) : null}

                {/* Interactive Quiz / Knowledge Check */}
                {activeLesson.quiz && Array.isArray(activeLesson.quiz) && activeLesson.quiz.length ? (
                  <QuizIsland questions={activeLesson.quiz as QuizQuestion[]} />
                ) : null}

                {/* Bottom Pagination Controls: Previous & Next Lesson */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-neutral-200 dark:border-neutral-800 mt-6">
                  {prevLesson ? (
                    <Button variant="secondary" asChild>
                      <NextLink href={`/tutorials/${tutorial.slug}?lesson=${prevLesson.slug}`}>
                        <Icon icon={ArrowLeftIcon} />
                        Previous: {prevLesson.title}
                      </NextLink>
                    </Button>
                  ) : <div />}

                  {nextLesson ? (
                    <Button variant="primary" asChild>
                      <NextLink href={`/tutorials/${tutorial.slug}?lesson=${nextLesson.slug}`}>
                        Next: {nextLesson.title}
                        <Icon icon={ArrowRightIcon} />
                      </NextLink>
                    </Button>
                  ) : (
                    <Button variant="primary" asChild>
                      <NextLink href="/tutorials">
                        <Icon icon={CheckCircleIcon} />
                        Complete Tutorial!
                      </NextLink>
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <p className={tokens.overrides["card-meta"]}>No lessons found in this tutorial.</p>
            )}
          </main>
        </div>
      </Container>
    </div>
  );
}
