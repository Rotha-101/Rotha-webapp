import { ArrowRightIcon, CheckCircleIcon, ClockIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { listCourses } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Short Courses & Mini LMS | Chea Rotha",
  description:
    "Structured technical courses on Battery Energy Storage Systems (BESS), Machine Learning, and Time-Series Analytics with verified syllabi and learning objectives.",
};

export default async function CoursesHubPage() {
  const courses = await listCourses();

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-12">
        {/* Hub Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>MINI LMS</span>
            <span className={tokens.overrides["card-meta"]}>Structured Professional Curriculum</span>
          </div>
          <Text as="h1" variant="display-sm">
            Master Specialized Engineering & Data Science
          </Text>
          <Text variant="body-md" className={tokens.overrides["text-muted"]}>
            Curated short courses designed to bridge the gap between academic theory and production energy storage and machine learning engineering.
          </Text>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((c) => (
            <div
              key={c.id}
              className={cn(
                tokens.overrides["admin-panel"],
                "flex flex-col justify-between gap-8 p-8 border-2 hover:border-neutral-900 dark:hover:border-white transition-all",
              )}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className={tokens.overrides["badge-code"]}>{c.category}</span>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <Icon icon={ClockIcon} />
                    <span>{c.estimatedDuration}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["text-ink"])}>
                    {c.title}
                  </h2>
                  <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"])}>
                    {c.description}
                  </p>
                </div>

                {/* Objectives */}
                {c.objectives && c.objectives.length ? (
                  <div className="flex flex-col gap-2 pt-2">
                    <span className={cn(tokens.overrides["card-meta"], tokens.overrides["count-strong"])}>
                      What you will learn:
                    </span>
                    <ul role="list" className="flex flex-col gap-1.5">
                      {c.objectives.slice(0, 3).map((obj) => (
                        <li key={obj} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                          <span className="shrink-0 text-emerald-500 mt-0.5">
                            <Icon icon={CheckCircleIcon} />
                          </span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span>Instructor: <strong>{c.instructorName}</strong></span>
                  <span className="capitalize">Difficulty: {c.difficulty}</span>
                </div>

                <Button variant="primary" asChild className="w-full justify-center">
                  <NextLink href={`/courses/${c.slug}`}>
                    Explore course & syllabus
                    <Icon icon={ArrowRightIcon} />
                  </NextLink>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
