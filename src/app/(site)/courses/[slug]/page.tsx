import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  FileIcon,
  VideoIcon,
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
import { getCourseWithCurriculum } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lesson?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCourseWithCurriculum(slug);
  if (!data) return { title: "Course Not Found" };

  return {
    title: `${data.course.title} — Course Syllabus & Learning | Chea Rotha`,
    description: data.course.description,
  };
}

export default async function CourseDetailPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolved = searchParams ? await searchParams : {};
  const activeLessonSlug = resolved.lesson || "";

  const data = await getCourseWithCurriculum(slug);
  if (!data) notFound();

  const { course, chapters } = data;
  const allLessons = chapters.flatMap((c) => c.lessons);
  const activeLesson = allLessons.find((l) => l.slug === activeLessonSlug);

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 max-w-6xl 2xl:max-w-7xl flex flex-col gap-10">
        {/* Navigation Breadcrumb */}
        <NextLink
          href="/courses"
          className={cn(
            "inline-flex items-center gap-2 self-start",
            tokens.overrides["card-meta"],
            tokens.overrides["link-hover"],
          )}
        >
          <Icon icon={ArrowLeftIcon} />
          Back to Courses
        </NextLink>

        {/* If viewing a lesson, render the lesson workspace */}
        {activeLesson ? (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4">
              <span className={tokens.overrides["badge-code"]}>LESSON WORKSPACE</span>
              <Text as="h1" variant="display-sm">
                {activeLesson.title}
              </Text>
              <span className={tokens.overrides["card-meta"]}>
                Estimated study time: {activeLesson.durationMinutes} minutes
              </span>
            </div>

            <div className="flex flex-col gap-4 text-base sm:text-lg leading-relaxed text-neutral-800 dark:text-neutral-200">
              <p className="whitespace-pre-wrap">{activeLesson.content}</p>
            </div>

            {activeLesson.codeSnippet ? (
              <CodeBlock
                code={activeLesson.codeSnippet}
                language={activeLesson.language}
                title={`${activeLesson.title} Implementation`}
              />
            ) : null}

            {activeLesson.exercisePrompt ? (
              <div className={tokens.overrides["attention-card"]}>
                <div className="flex flex-col gap-1">
                  <span className={tokens.overrides["badge-info"]}>PRACTICAL EXERCISE</span>
                  <p className={cn(tokens.typography["body-md"], tokens.overrides["count-strong"])}>
                    {activeLesson.exercisePrompt}
                  </p>
                </div>
              </div>
            ) : null}

            {activeLesson.quiz && Array.isArray(activeLesson.quiz) && activeLesson.quiz.length ? (
              <QuizIsland questions={activeLesson.quiz as QuizQuestion[]} />
            ) : null}

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <Button variant="secondary" asChild>
                <NextLink href={`/courses/${course.slug}`}>
                  <Icon icon={ArrowLeftIcon} />
                  Return to Course Syllabus
                </NextLink>
              </Button>
            </div>
          </div>
        ) : (
          /* Main Course Overview & Curriculum View */
          <div className="flex flex-col gap-10">
            {/* Header info */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={tokens.overrides["badge-code"]}>{course.category}</span>
                <span className="capitalize text-xs text-neutral-500">
                  Level: {course.difficulty}
                </span>
                <span className="text-xs text-neutral-500">· {course.estimatedDuration}</span>
              </div>

              <Text as="h1" variant="display-sm">
                {course.title}
              </Text>

              <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"])}>
                {course.description}
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="size-10 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-bold text-sm">
                  CR
                </div>
                <div className="flex flex-col">
                  <span className={cn(tokens.typography["body-sm"], tokens.overrides["count-strong"])}>
                    Instructor: {course.instructorName}
                  </span>
                  <span className={tokens.overrides["card-meta"]}>
                    {course.instructorTitle}
                  </span>
                </div>
              </div>
            </div>

            {/* Objectives & Prerequisites Panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={cn(tokens.overrides["admin-panel"], "p-6 flex flex-col gap-4")}>
                <h3 className={cn(tokens.typography["title-md"], tokens.overrides["text-ink"])}>
                  Learning Objectives
                </h3>
                <ul role="list" className="flex flex-col gap-2">
                  {course.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                      <span className="shrink-0 text-emerald-500 mt-1">
                        <Icon icon={CheckCircleIcon} />
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={cn(tokens.overrides["admin-panel"], "p-6 flex flex-col gap-4")}>
                <h3 className={cn(tokens.typography["title-md"], tokens.overrides["text-ink"])}>
                  Prerequisites
                </h3>
                <ul role="list" className="flex flex-col gap-2">
                  {course.prerequisites.map((req) => (
                    <li key={req} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                      <span className={tokens.overrides["badge-code"]}>•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Curriculum Breakdown */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["text-ink"])}>
                  Course Curriculum & Modules
                </h2>
                <span className={tokens.overrides["card-meta"]}>
                  {chapters.length} Modules · {allLessons.length} Lessons
                </span>
              </div>

              <div className="flex flex-col gap-6">
                {chapters.map((ch, idx) => (
                  <div key={ch.id} className={cn(tokens.overrides["admin-panel"], "p-6 flex flex-col gap-4")}>
                    <div className="flex flex-col gap-1 pb-3 border-b border-neutral-200 dark:border-neutral-800">
                      <span className={tokens.overrides["badge-code"]}>MODULE {idx + 1}</span>
                      <h3 className={cn(tokens.typography["title-md"], tokens.overrides["text-ink"])}>
                        {ch.title}
                      </h3>
                      {ch.description ? (
                        <p className={tokens.overrides["card-meta"]}>{ch.description}</p>
                      ) : null}
                    </div>

                    <ul role="list" className="flex flex-col gap-2">
                      {ch.lessons.map((lesson) => (
                        <li key={lesson.id}>
                          <NextLink
                            href={`/courses/${course.slug}?lesson=${lesson.slug}`}
                            className={cn(
                              "flex items-center justify-between p-3.5 rounded-lg border border-neutral-200 dark:border-neutral-800",
                              tokens.overrides["button-secondary-hover"],
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-neutral-500">
                                <Icon icon={lesson.videoUrl ? VideoIcon : FileIcon} />
                              </span>
                              <span className={cn(tokens.typography["body-md"], tokens.overrides["count-strong"])}>
                                {lesson.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={tokens.overrides["card-meta"]}>
                                {lesson.durationMinutes} min
                              </span>
                              <span className="text-neutral-400">
                                <Icon icon={ArrowRightIcon} />
                              </span>
                            </div>
                          </NextLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
