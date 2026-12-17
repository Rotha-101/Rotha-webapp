import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  FileIcon,
  VideoIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { TokyoDetailHero } from "@/components/data-display/tokyo-detail-hero";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import {
  QuizIsland,
  type QuizQuestion,
} from "@/components/islands/quiz-island";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { CodeBlock } from "@/components/primitives/code-block";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { getCourseWithCurriculum } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lesson?: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCourseWithCurriculum(slug);
  if (!data) return { title: "Course Not Found" };

  return {
    title: `${data.course.title} — Course Syllabus | Chea Rotha`,
    description: data.course.description,
  };
}

export default async function CourseDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolved = searchParams ? await searchParams : {};
  const activeLessonSlug = resolved.lesson || "";

  const data = await getCourseWithCurriculum(slug);
  if (!data) notFound();

  const { course, chapters } = data;
  const allLessons = chapters.flatMap((c) => c.lessons);
  const activeLesson = allLessons.find((l) => l.slug === activeLessonSlug);
  const backdrop = JAPAN_TAB_BACKDROPS.courses;

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoDetailHero
        backHref={activeLesson ? `/courses/${course.slug}` : "/courses"}
        backLabel={activeLesson ? "Back to Syllabus" : "Back to Courses"}
        eyebrow={`${course.category} · ${course.difficulty.toUpperCase()}`}
        title={activeLesson ? activeLesson.title : course.title}
        summary={
          activeLesson
            ? `Course module lesson · Estimated study time: ${activeLesson.durationMinutes} minutes`
            : course.description
        }
        metaLine={`Instructor: ${course.instructorName} · ${course.estimatedDuration} · ${allLessons.length} Lessons`}
        backdropSrc={backdrop.src}
        backdropAlt={backdrop.alt}
      />

      <Container className="flex max-w-5xl flex-col gap-10 py-10 sm:py-14">
        {activeLesson ? (
          <div className="flex flex-col gap-8">
            <RichMarkdown content={activeLesson.content} />

            {activeLesson.codeSnippet ? (
              <CodeBlock
                code={activeLesson.codeSnippet}
                language={activeLesson.language}
                title={`${activeLesson.title} Implementation`}
              />
            ) : null}

            {activeLesson.exercisePrompt ? (
              <div className={tokens.overrides["attention-card"]}>
                <div className="flex flex-col gap-1.5">
                  <span className={tokens.overrides["badge-info"]}>
                    PRACTICAL EXERCISE
                  </span>
                  <Text variant="body-md">{activeLesson.exercisePrompt}</Text>
                </div>
              </div>
            ) : null}

            {activeLesson.quiz &&
            Array.isArray(activeLesson.quiz) &&
            activeLesson.quiz.length ? (
              <QuizIsland questions={activeLesson.quiz as QuizQuestion[]} />
            ) : null}

            <div
              className={cn(
                "flex flex-wrap items-center justify-between gap-4 pt-6",
                tokens.overrides["hairline-top"],
              )}
            >
              <Button variant="secondary" asChild>
                <NextLink href={`/courses/${course.slug}`}>
                  <Icon icon={ArrowLeftIcon} />
                  Return to Course Syllabus
                </NextLink>
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Card
                surface="muted"
                className={cn(
                  "flex flex-col gap-4 p-6",
                  tokens.overrides["tokyo-panel"],
                )}
              >
                <Text as="h2" variant="title-md">
                  Learning Objectives
                </Text>
                <ul role="list" className="flex flex-col gap-2.5">
                  {course.objectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-2.5 text-sm text-fg-muted"
                    >
                      <span className="mt-0.5 shrink-0 text-success">
                        <Icon icon={CheckCircleIcon} />
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card
                surface="muted"
                className={cn(
                  "flex flex-col gap-4 p-6",
                  tokens.overrides["tokyo-panel"],
                )}
              >
                <Text as="h2" variant="title-md">
                  Prerequisites & Target Stack
                </Text>
                <ul role="list" className="flex flex-col gap-2.5">
                  {course.prerequisites.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-sm text-fg-muted"
                    >
                      <span className={tokens.overrides["bullet-dot"]} />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Text as="h2" variant="title-lg">
                  Course Curriculum & Modules
                </Text>
                <span className={tokens.overrides["card-meta"]}>
                  {chapters.length} Modules · {allLessons.length} Lessons
                </span>
              </div>

              <div className="flex flex-col gap-6">
                {chapters.map((ch, idx) => (
                  <Card
                    key={ch.id}
                    surface="outlined"
                    className={cn(
                      "flex flex-col gap-4 p-6",
                      tokens.overrides["tokyo-panel"],
                    )}
                  >
                    <div
                      className={cn(
                        "flex flex-col gap-1.5 pb-3",
                        tokens.overrides["hairline-bottom"],
                      )}
                    >
                      <div>
                        <Badge>MODULE {idx + 1}</Badge>
                      </div>
                      <Text as="h3" variant="title-md">
                        {ch.title}
                      </Text>
                      {ch.description ? (
                        <Text variant="body-sm" tone="muted">
                          {ch.description}
                        </Text>
                      ) : null}
                    </div>

                    <ul role="list" className="flex flex-col gap-2">
                      {ch.lessons.map((lesson) => (
                        <li key={lesson.id}>
                          <NextLink
                            href={`/courses/${course.slug}?lesson=${lesson.slug}`}
                            className={cn(
                              "flex items-center justify-between rounded-md border border-line p-3.5",
                              tokens.overrides["button-secondary-hover"],
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <span className={tokens.overrides["card-meta"]}>
                                <Icon
                                  icon={lesson.videoUrl ? VideoIcon : FileIcon}
                                />
                              </span>
                              <span className={tokens.typography["body-md"]}>
                                {lesson.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={tokens.overrides["card-meta"]}>
                                {lesson.durationMinutes} min
                              </span>
                              <Icon icon={ArrowRightIcon} />
                            </div>
                          </NextLink>
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
