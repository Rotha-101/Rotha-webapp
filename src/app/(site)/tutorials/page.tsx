import {
  ArrowRightIcon,
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GraphIcon,
  ServerIcon,
  ShieldIcon,
  WorkflowIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { TokyoPageHero } from "@/components/sections/tokyo-page-hero";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listTutorials } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const TUTORIAL_CARD_VARIANTS = [
  tokens.overrides["tutorial-notebook-teal"],
  tokens.overrides["tutorial-notebook-sky"],
  tokens.overrides["tutorial-notebook-coral"],
] as const;

function toGroupSlug(category: string): string {
  return category
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const PREFERRED_GROUP_ORDER = ["data-science", "computer-science"];

export const metadata: Metadata = {
  title: "Interactive Programming Tutorials | Chea Rotha",
  description:
    "Structured bilingual handbooks organized by discipline — Data Science (Security, Warehousing, ML Models, Data Engineering) and Computer Science (Hardware, Software, Networking, CLI).",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

export default async function TutorialsHubPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeGroup = resolved.category ? toGroupSlug(resolved.category) : "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const [allTutorials, siteData] = await Promise.all([
    listTutorials({ status: "published" }),
    getSiteData(),
  ]);
  const appearance = resolveAppearance(siteData.appearance);
  const header = appearance.hubHeaders.tutorials;
  const backdrop = {
    src: appearance.pageBackdrops.tutorials,
    alt: JAPAN_TAB_BACKDROPS.tutorials.alt,
  };
  let tutorials = allTutorials;
  if (activeGroup) {
    tutorials = tutorials.filter(
      (tut) => toGroupSlug(tut.category) === activeGroup,
    );
  }
  if (search) {
    tutorials = tutorials.filter(
      (tut) =>
        tut.title.toLowerCase().includes(search) ||
        tut.description.toLowerCase().includes(search) ||
        tut.category.toLowerCase().includes(search) ||
        tut.difficulty.toLowerCase().includes(search),
    );
  }

  // Build group filter tabs from real tutorial categories
  const groupCounts = new Map<string, { label: string; slug: string; count: number }>();
  for (const tut of allTutorials) {
    const slug = toGroupSlug(tut.category);
    const existing = groupCounts.get(slug);
    if (existing) {
      existing.count += 1;
    } else {
      groupCounts.set(slug, { label: tut.category, slug, count: 1 });
    }
  }
  const orderedGroups = [...groupCounts.values()].sort((a, b) => {
    const ai = PREFERRED_GROUP_ORDER.indexOf(a.slug);
    const bi = PREFERRED_GROUP_ORDER.indexOf(b.slug);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.label.localeCompare(b.label);
  });

  const filterTabs = [
    { label: "All Groups", slug: "", count: allTutorials.length },
    ...orderedGroups,
  ];

  const top = allTutorials[0];
  const featured = top
    ? { title: top.title, href: `/tutorials/${top.slug}` as const }
    : undefined;

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoPageHero
        eyebrow={header.eyebrow}
        eyebrowKm={header.eyebrowKm}
        title={header.title}
        titleKm={header.titleKm}
        summary={header.summary}
        summaryKm={header.summaryKm}
        stats={[
          { label: "learningTracks", value: allTutorials.length },
          { label: "format", value: "formatValue" },
        ]}
        backdrop={backdrop}
        featured={featured}
      />

      <section id="directory" className="scroll-mt-16">
        <Container className="flex flex-col gap-10 py-12 sm:py-16">
          <HubFilterBar
            variant="tokyo"
            baseHref="/tutorials#directory"
            activeCategory={activeGroup}
            categories={filterTabs}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search tutorials..."
          />

          {tutorials.length === 0 ? (
            <EmptyStatePanel
              variant="tokyo"
              title="No tutorials match your filter"
              description="Reset the group filter or try searching for Security, Warehouse, Machine Learning, Data Engineering, or Computer."
              resetHref="/tutorials#directory"
              resetLabel="View all groups"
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
                const media = resolveMediaAsset(tut.resolvedCoverUrl, "tutorials", [
                  tut.slug,
                  tut.category,
                ]);
                const cardClass =
                  TUTORIAL_CARD_VARIANTS[
                    idx % TUTORIAL_CARD_VARIANTS.length
                  ];

                return (
                  <article key={tut.id} className={cardClass}>
                    <NextLink
                      href={`/tutorials/${tut.slug}`}
                      className={cn(
                        "block",
                        tokens.overrides["tutorial-notebook-media"],
                      )}
                      aria-label={tut.title}
                    >
                      <div
                        className={
                          tokens.overrides["tutorial-notebook-media-inner"]
                        }
                      >
                        <EditorialMediaFrame
                          src={media.src}
                          alt={media.alt}
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          unoptimized={media.isPlaceholder}
                        />
                      </div>
                    </NextLink>

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="tutorial-card-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="tutorial-card-icon" aria-hidden="true">
                              <Icon
                                icon={
                                  tut.icon === "Shield"
                                    ? ShieldIcon
                                    : tut.icon === "Database"
                                      ? DatabaseIcon
                                      : tut.icon === "Cpu"
                                        ? CpuIcon
                                        : tut.icon === "Workflow"
                                          ? WorkflowIcon
                                          : tut.icon === "Server"
                                            ? ServerIcon
                                            : tut.icon === "LineChart"
                                              ? GraphIcon
                                              : CodeIcon
                                }
                              />
                            </span>
                            <span
                              className={
                                tokens.overrides["article-sketch-category"]
                              }
                            >
                              {tut.category}
                            </span>
                          </div>
                          <span
                            className={tokens.overrides["tutorial-sketch-live"]}
                          >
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

                        <Text
                          variant="body-md"
                          tone="muted"
                          className="text-pretty"
                        >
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
                          className={cn(
                            tokens.overrides["card-meta"],
                            "capitalize",
                          )}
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
