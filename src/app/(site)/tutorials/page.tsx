import { ArrowRightIcon, CodeIcon, GraphIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import {
  JapanScenicShowcase,
  type JapanShowcaseSlide,
} from "@/components/islands/japan-scenic-showcase";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { HubHeader } from "@/components/sections/hub-header";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listTutorials } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Interactive Programming Tutorials | Chea Rotha",
  description:
    "Learn Python, Time-Series Modeling, Machine Learning, and SCADA BESS Analytics step-by-step with runnable code snippets, expected outputs, and quizzes.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

const TRACK_LABELS: Record<string, string> = {
  "python-data-science": "Python & ML",
  "time-series-forecasting": "Time Series",
  "scada-bess-analytics": "SCADA & BESS",
};

export default async function TutorialsHubPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeLevel = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const allTutorials = await listTutorials();
  let tutorials = allTutorials;
  if (activeLevel) {
    tutorials = tutorials.filter((tut) => tut.difficulty === activeLevel);
  }
  if (search) {
    tutorials = tutorials.filter(
      (tut) =>
        tut.title.toLowerCase().includes(search) ||
        tut.description.toLowerCase().includes(search) ||
        tut.category.toLowerCase().includes(search),
    );
  }

  const backdrop = JAPAN_TAB_BACKDROPS.tutorials;
  const showcaseSlides: JapanShowcaseSlide[] = allTutorials.map((tut, idx) => ({
    id: tut.id,
    shortLabel: TRACK_LABELS[tut.slug] || tut.category || `Track ${idx + 1}`,
    title: tut.title,
    summary: tut.description,
    sectionHeading: `Interactive Curriculum · ${tut.difficulty.toUpperCase()}`,
    sectionBody:
      "Every chapter pairs concise mathematical explanations with runnable Python blocks, expected terminal outputs, and interactive comprehension quizzes.",
    footerLead: `${tut.category} Track — `,
    footerHighlight: "Start interactive lessons →",
    ctaHref: `/tutorials/${tut.slug}`,
    backdropSrc: backdrop.src,
    backdropAlt: backdrop.alt,
  }));

  const filterTabs = [
    { label: "All Levels", slug: "", count: allTutorials.length },
    {
      label: "Beginner",
      slug: "beginner",
      count: allTutorials.filter((t) => t.difficulty === "beginner").length,
    },
    {
      label: "Intermediate",
      slug: "intermediate",
      count: allTutorials.filter((t) => t.difficulty === "intermediate").length,
    },
    {
      label: "Advanced",
      slug: "advanced",
      count: allTutorials.filter((t) => t.difficulty === "advanced").length,
    },
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      {showcaseSlides.length > 0 ? (
        <JapanScenicShowcase
          brandMark="tutorials."
          ariaLabel="Interactive programming tutorials showcase"
          topLinks={[
            { label: "Tracks", href: "#directory" },
            { label: "Courses", href: "/courses" },
            { label: "Articles", href: "/articles" },
          ]}
          slides={showcaseSlides}
        />
      ) : null}

      <section id="directory" className="scroll-mt-16">
        <Container className="py-12 sm:py-16 flex flex-col gap-10">
          <HubHeader
            eyebrow="Practical Tutorials"
            eyebrowNote="Step-by-Step Interactive Curriculum"
            title="Learn Coding & Machine Learning Hands-On"
            description="Self-paced technical chapters built for applied data scientists—complete with annotated Python snippets, expected console outputs, and knowledge checks."
            stats={[
              { label: "Learning tracks", value: allTutorials.length },
              { label: "Format", value: "Code + Quiz" },
            ]}
          />

          <HubFilterBar
            baseHref="/tutorials#directory"
            activeCategory={activeLevel}
            categories={filterTabs}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search tutorials..."
          />

          {tutorials.length === 0 ? (
            <EmptyStatePanel
              title="No tutorials match your filter"
              description="Reset the difficulty filter or try searching for Python, Time Series, or BESS."
              resetHref="/tutorials#directory"
              resetLabel="View all tracks"
            />
          ) : (
            <div
              className={cn(
                tutorials.length % 3 === 0
                  ? tokens.layout["feature-grid-3"]
                  : tokens.layout["feature-grid-2"],
              )}
            >
              {tutorials.map((tut) => {
                const media = resolveMediaAsset(null, "tutorials", [
                  tut.slug,
                  tut.category,
                ]);
                return (
                  <article
                    key={tut.id}
                    className={cn(
                      tokens.overrides["project-card-shell"],
                      "flex h-full flex-col",
                    )}
                  >
                    <NextLink href={`/tutorials/${tut.slug}`} className="block">
                      <EditorialMediaFrame
                        src={media.src}
                        alt={media.alt}
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        unoptimized={media.isPlaceholder}
                      />
                    </NextLink>

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={tokens.overrides["service-icon-box"]}>
                              <Icon
                                icon={
                                  tut.icon === "LineChart" ? GraphIcon : CodeIcon
                                }
                              />
                            </span>
                            <Badge>{tut.category}</Badge>
                          </div>
                          <span className={tokens.overrides["badge-success"]}>
                            Interactive
                          </span>
                        </div>

                        <NextLink
                          href={`/tutorials/${tut.slug}`}
                          className={tokens.overrides["link-hover"]}
                        >
                          <Text as="h2" variant="title-md">
                            {tut.title}
                          </Text>
                        </NextLink>

                        <Text variant="body-md" tone="muted" className="text-pretty">
                          {tut.description}
                        </Text>
                      </div>

                      <div
                        className={cn(
                          "mt-auto flex items-center justify-between gap-3 pt-3",
                          tokens.overrides["hairline-top"],
                        )}
                      >
                        <span
                          className={cn(tokens.overrides["card-meta"], "capitalize")}
                        >
                          Level: {tut.difficulty}
                        </span>

                        <Button variant="primary" size="small" asChild>
                          <NextLink href={`/tutorials/${tut.slug}`}>
                            Start tutorial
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
