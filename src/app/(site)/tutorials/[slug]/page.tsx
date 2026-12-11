import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronRightIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { JapanDetailHero } from "@/components/data-display/japan-detail-hero";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { QuizIsland, type QuizQuestion } from "@/components/islands/quiz-island";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { CodeBlock } from "@/components/primitives/code-block";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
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

export default async function TutorialReaderPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolvedParams = searchParams ? await searchParams : {};
  const activeLessonSlug = resolvedParams.lesson || "";

  const data = await getTutorialWithCurriculum(slug);
  if (!data) notFound();

  const { tutorial, chapters } = data;
  const allLessons = chapters.flatMap((c) => c.lessons);
  const activeLesson =
    allLessons.find((l) => l.slug === activeLessonSlug) || allLessons[0];

  const currentIndex = allLessons.findIndex((l) => l.id === activeLesson?.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
  const backdrop = JAPAN_TAB_BACKDROPS.tutorials;

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <JapanDetailHero
        backHref="/tutorials"
        backLabel="Back to Tutorials"
        eyebrow={`${tutorial.category} · ${tutorial.difficulty.toUpperCase()}`}
        title={tutorial.title}
        summary={tutorial.description}
        metaLine={`${chapters.length} Chapters · ${allLessons.length} Interactive Lessons`}
        backdropSrc={backdrop.src}
        backdropAlt={backdrop.alt}
      />

      <Container className="py-10 sm:py-14 flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Curriculum Tree Sidebar */}
          <Card
            surface="muted"
            as="div"
            className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-4 p-5"
          >
            <div
              className={cn(
                "flex flex-col gap-1 pb-3",
                tokens.overrides["hairline-bottom"],
              )}
            >
              <span className={tokens.overrides["badge-code"]}>
                TUTORIAL CURRICULUM
              </span>
              <Text as="h2" variant="title-md">
                {tutorial.title}
              </Text>
            </div>

            <nav aria-label="Lessons navigation" className="flex flex-col gap-5">
              {chapters.map((ch) => (
                <div key={ch.id} className="flex flex-col gap-2">
                  <span className={tokens.overrides["card-meta"]}>
                    {ch.title}
                  </span>
                  <ul
                    role="list"
                    className="flex flex-col gap-1 border-l-2 border-line pl-2"
                  >
                    {ch.lessons.map((lesson) => {
                      const isActive = lesson.id === activeLesson?.id;
                      return (
                        <li key={lesson.id}>
                          <NextLink
                            href={`/tutorials/${tutorial.slug}?lesson=${lesson.slug}`}
                            className={cn(
                              "flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors",
                              isActive
                                ? tokens.overrides["hub-filter-pill-active"]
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
          </Card>

          {/* Active Lesson Workspace */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {activeLesson ? (
              <div className="flex flex-col gap-6">
                <div
                  className={cn(
                    "flex flex-col gap-2 pb-4",
                    tokens.overrides["hairline-bottom"],
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className={tokens.overrides["badge-code"]}>
                      LESSON {currentIndex + 1} OF {allLessons.length}
                    </span>
                    <span className={tokens.overrides["badge-success"]}>
                      Interactive
                    </span>
                  </div>
                  <Text as="h2" variant="display-sm">
                    {activeLesson.title}
                  </Text>
                </div>

                <RichMarkdown content={activeLesson.content} />

                {activeLesson.codeSnippet ? (
                  <div className="flex flex-col gap-2">
                    <Text as="span" variant="title-sm">
                      Example Code ({activeLesson.language})
                    </Text>
                    <CodeBlock
                      code={activeLesson.codeSnippet}
                      language={activeLesson.language}
                      title={`${activeLesson.title} Example`}
                      expectedOutput={activeLesson.expectedOutput}
                    />
                  </div>
                ) : null}

                {activeLesson.quiz &&
                Array.isArray(activeLesson.quiz) &&
                activeLesson.quiz.length ? (
                  <QuizIsland questions={activeLesson.quiz as QuizQuestion[]} />
                ) : null}

                <div
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-4 pt-6 mt-4",
                    tokens.overrides["hairline-top"],
                  )}
                >
                  {prevLesson ? (
                    <Button variant="secondary" asChild>
                      <NextLink
                        href={`/tutorials/${tutorial.slug}?lesson=${prevLesson.slug}`}
                      >
                        <Icon icon={ArrowLeftIcon} />
                        Previous: {prevLesson.title}
                      </NextLink>
                    </Button>
                  ) : (
                    <div />
                  )}

                  {nextLesson ? (
                    <Button variant="primary" asChild>
                      <NextLink
                        href={`/tutorials/${tutorial.slug}?lesson=${nextLesson.slug}`}
                      >
                        Next: {nextLesson.title}
                        <Icon icon={ArrowRightIcon} />
                      </NextLink>
                    </Button>
                  ) : (
                    <Button variant="primary" asChild>
                      <NextLink href="/tutorials">
                        <Icon icon={CheckCircleIcon} />
                        Complete Tutorial
                      </NextLink>
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <p className={tokens.overrides["card-meta"]}>
                No lessons found in this tutorial yet.
              </p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
