import {
  ArrowUpRightIcon,
  BookIcon,
  DatabaseIcon,
  FileCodeIcon,
  StackIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";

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
import { listLearningResources } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Curated Learning Resources & Data Toolkits | Chea Rotha",
  description:
    "Hand-picked data science cheatsheets, mathematical statistics textbooks, open energy datasets, and high-performance tools curated by Chea Rotha.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

const getIcon = (cat: string) => {
  switch (cat) {
    case "cheatsheet":
      return FileCodeIcon;
    case "dataset":
      return DatabaseIcon;
    case "book":
      return BookIcon;
    default:
      return StackIcon;
  }
};

export default async function LearningResourcesPage({
  searchParams,
}: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeType = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const [allResources, siteData] = await Promise.all([
    listLearningResources(),
    getSiteData(),
  ]);
  const appearance = resolveAppearance(siteData.appearance);
  const header = appearance.hubHeaders.resources;
  const backdrop = {
    src: appearance.pageBackdrops.resources,
    alt: JAPAN_TAB_BACKDROPS.resources.alt,
  };
  let resources = allResources;
  if (activeType) {
    resources = resources.filter((r) => r.category === activeType);
  }
  if (search) {
    resources = resources.filter(
      (r) =>
        r.title.toLowerCase().includes(search) ||
        r.description.toLowerCase().includes(search) ||
        r.category.toLowerCase().includes(search),
    );
  }

  const CATEGORIES = [
    { label: "All Resources", slug: "", count: allResources.length },
    {
      label: "Cheatsheets",
      slug: "cheatsheet",
      count: allResources.filter((r) => r.category === "cheatsheet").length,
    },
    {
      label: "Datasets",
      slug: "dataset",
      count: allResources.filter((r) => r.category === "dataset").length,
    },
    {
      label: "Books",
      slug: "book",
      count: allResources.filter((r) => r.category === "book").length,
    },
    {
      label: "Tools",
      slug: "tool",
      count: allResources.filter((r) => r.category === "tool").length,
    },
  ];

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
          { label: "verifiedResources", value: allResources.length },
          {
            label: "openAccess",
            value: allResources.filter((r) => r.isFree).length,
          },
        ]}
        backdrop={backdrop}
      />

      <section id="directory" className="scroll-mt-16">
        <Container className="flex flex-col gap-10 py-12 sm:py-16">
          <HubFilterBar
            variant="tokyo"
            baseHref="/resources#directory"
            activeCategory={activeType}
            categories={CATEGORIES}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search resources..."
          />

          {resources.length === 0 ? (
            <EmptyStatePanel
              variant="tokyo"
              title="No resources match your filter"
              description="Reset the category filter or search for Pandas, Statsmodels, or Power Data."
              resetHref="/resources#directory"
              resetLabel="View all resources"
            />
          ) : (
            <div className={tokens.layout["feature-grid-3"]}>
              {resources.map((item) => {
                const media = resolveMediaAsset(null, "resources", [
                  item.category,
                ]);
                return (
                  <article
                    key={item.id}
                    className={cn(
                      tokens.overrides["project-card-shell"],
                      "flex h-full flex-col",
                    )}
                  >
                    <EditorialMediaFrame
                      src={media.src}
                      alt={media.alt}
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      unoptimized={media.isPlaceholder}
                    />

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={tokens.overrides["service-icon-box"]}
                            >
                              <Icon icon={getIcon(item.category)} />
                            </span>
                            <Badge>{item.category}</Badge>
                          </div>
                          <span className={tokens.overrides["badge-success"]}>
                            {item.isFree ? "Free Access" : "Premium"}
                          </span>
                        </div>

                        <Text as="h2" variant="title-md">
                          {item.title}
                        </Text>

                        <Text
                          variant="body-sm"
                          tone="muted"
                          className="text-pretty"
                        >
                          {item.description}
                        </Text>
                      </div>

                      <div
                        className={cn(
                          "mt-auto pt-4",
                          tokens.overrides["hairline-top"],
                        )}
                      >
                        <Button
                          variant="secondary"
                          asChild
                          className="w-full justify-between"
                        >
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>Access resource</span>
                            <Icon icon={ArrowUpRightIcon} />
                          </a>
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
