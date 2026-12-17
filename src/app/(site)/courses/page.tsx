import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { TokyoPageHero } from "@/components/sections/tokyo-page-hero";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listCourses } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Short Courses & Mini LMS | Chea Rotha",
  description:
    "Structured technical courses on Battery Energy Storage Systems (BESS), Machine Learning, and Time-Series Analytics with verified syllabi and learning objectives.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

export default async function CoursesHubPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeLevel = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const allCourses = await listCourses();
  let courses = allCourses;
  if (activeLevel) {
    courses = courses.filter((c) => c.difficulty === activeLevel);
  }
  if (search) {
    courses = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(search) ||
        c.description.toLowerCase().includes(search) ||
        c.category.toLowerCase().includes(search),
    );
  }

  const top = allCourses[0];
  const featured = top
    ? { title: top.title, href: `/courses/${top.slug}` as const }
    : undefined;

  const filterTabs = [
    { label: "All Courses", slug: "", count: allCourses.length },
    {
      label: "Intermediate",
      slug: "intermediate",
      count: allCourses.filter((c) => c.difficulty === "intermediate").length,
    },
    {
      label: "Advanced",
      slug: "advanced",
      count: allCourses.filter((c) => c.difficulty === "advanced").length,
    },
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoPageHero
        eyebrow="Courses"
        title="Master Specialized Engineering & Data Science"
        summary="Curated short courses designed to bridge quantitative mathematics, battery storage operations, and production machine learning pipelines."
        stats={[
          { label: "Available courses", value: allCourses.length },
          { label: "Curriculum", value: "Modules + Exercises" },
        ]}
        backdrop={JAPAN_TAB_BACKDROPS.courses}
        featured={featured}
      />

      <section id="directory" className="scroll-mt-16">
        <Container className="flex flex-col gap-10 py-12 sm:py-16">
          <HubFilterBar
            variant="tokyo"
            baseHref="/courses#directory"
            activeCategory={activeLevel}
            categories={filterTabs}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search courses..."
          />

          {courses.length === 0 ? (
            <EmptyStatePanel
              variant="tokyo"
              title="No courses match your filter"
              description="Clear your difficulty filter or try searching for BESS or Forecasting."
              resetHref="/courses#directory"
              resetLabel="View all courses"
            />
          ) : (
            <div className={tokens.layout["feature-grid-2"]}>
              {courses.map((c) => {
                const media = resolveMediaAsset(null, "courses", [
                  c.slug,
                  c.category,
                ]);
                return (
                  <article
                    key={c.id}
                    className={cn(
                      tokens.overrides["project-card-shell"],
                      "flex h-full flex-col",
                    )}
                  >
                    <NextLink href={`/courses/${c.slug}`} className="block">
                      <EditorialMediaFrame
                        src={media.src}
                        alt={media.alt}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        unoptimized={media.isPlaceholder}
                      />
                    </NextLink>

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge>{c.category}</Badge>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1",
                              tokens.overrides["card-meta"],
                            )}
                          >
                            <Icon icon={ClockIcon} />
                            {c.estimatedDuration}
                          </span>
                        </div>

                        <NextLink
                          href={`/courses/${c.slug}`}
                          className={tokens.overrides["link-hover"]}
                        >
                          <Text as="h2" variant="title-lg">
                            {c.title}
                          </Text>
                        </NextLink>

                        <Text
                          variant="body-md"
                          tone="muted"
                          className="text-pretty"
                        >
                          {c.description}
                        </Text>

                        {c.objectives && c.objectives.length > 0 ? (
                          <div className="flex flex-col gap-2 pt-1">
                            <span className={tokens.overrides["card-meta"]}>
                              What you will learn:
                            </span>
                            <ul role="list" className="flex flex-col gap-1.5">
                              {c.objectives.slice(0, 3).map((obj) => (
                                <li
                                  key={obj}
                                  className="flex items-start gap-2 text-sm text-fg-muted"
                                >
                                  <span className="mt-0.5 shrink-0 text-success">
                                    <Icon icon={CheckCircleIcon} />
                                  </span>
                                  <span>{obj}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>

                      <div
                        className={cn(
                          "mt-auto flex flex-wrap items-center justify-between gap-3 pt-4",
                          tokens.overrides["hairline-top"],
                        )}
                      >
                        <span
                          className={cn(
                            tokens.overrides["card-meta"],
                            "capitalize",
                          )}
                        >
                          {c.instructorName} · {c.difficulty}
                        </span>

                        <Button variant="primary" size="small" asChild>
                          <NextLink href={`/courses/${c.slug}`}>
                            Explore syllabus
                            <Icon icon={ArrowRightIcon} />
                          </NextLink>
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
