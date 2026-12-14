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
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { HubHeader } from "@/components/sections/hub-header";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listTutorials } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

const TUTORIAL_SKETCH_VARIANTS = [
  {
    card: tokens.overrides["tutorial-notebook-teal"],
    icon: tokens.overrides["service-icon-teal"],
  },
  {
    card: tokens.overrides["tutorial-notebook-sky"],
    icon: tokens.overrides["service-icon-sky"],
  },
  {
    card: tokens.overrides["tutorial-notebook-coral"],
    icon: tokens.overrides["service-icon-gold"],
  },
] as const;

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
            variant="sketch"
            eyebrow="Tutorials"
            eyebrowNote="Step-by-Step Interactive Curriculum."
            title="Practical Interactive Tracks"
            description="Self-paced technical chapters built for applied data scientists—complete with annotated Python snippets, expected console outputs, and knowledge checks."
            stats={[
              { label: "learning tracks", value: allTutorials.length },
              { label: "format", value: "Code + Quiz" },
            ]}
          />

          <HubFilterBar
            variant="sketch"
            baseHref="/tutorials#directory"
            activeCategory={activeLevel}
            categories={filterTabs}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search tutorials..."
          />

          {tutorials.length === 0 ? (
            <EmptyStatePanel
              variant="sketch"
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
              {tutorials.map((tut, idx) => {
                const media = resolveMediaAsset(null, "tutorials", [
                  tut.slug,
                  tut.category,
                ]);
                const palette =
                  TUTORIAL_SKETCH_VARIANTS[
                    idx % TUTORIAL_SKETCH_VARIANTS.length
                  ];

                return (
                  <article key={tut.id} className={palette.card}>
                    <NextLink
                      href={`/tutorials/${tut.slug}`}
                      className={cn(
                        "block",
                        tokens.overrides["tutorial-notebook-media"],
                      )}
                      aria-label={tut.title}
                    >
                      <div className={tokens.overrides["tutorial-notebook-media-inner"]}>
                        <EditorialMediaFrame
                          src={media.src}
                          alt={media.alt}
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          unoptimized={media.isPlaceholder}
                        />
                      </div>
                    </NextLink>

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={tokens.overrides["tutorial-notebook-track"]}>
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className={palette.icon}>
                              <Icon
                                icon={
                                  tut.icon === "LineChart" ? GraphIcon : CodeIcon
                                }
                              />
                            </span>
                            <span className={tokens.overrides["article-sketch-category"]}>
                              {tut.category}
                            </span>
                          </div>
                          <span className={tokens.overrides["tutorial-sketch-live"]}>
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
                          "mt-auto flex items-center justify-between gap-3 pt-3.5",
                          tokens.overrides["article-sketch-divider"],
                        )}
                      >
                        <span
                          className={cn(tokens.overrides["card-meta"], "capitalize")}
                        >
                          Level: {tut.difficulty}
                        </span>

                        <NextLink
                          href={`/tutorials/${tut.slug}`}
                          className={tokens.overrides["tutorial-notebook-cta"]}
                        >
                          Start tutorial
                          <Icon icon={ArrowRightIcon} />
                        </NextLink>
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
