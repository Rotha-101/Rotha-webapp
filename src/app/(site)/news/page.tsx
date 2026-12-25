import { ArrowRightIcon, LinkExternalIcon } from "@primer/octicons-react";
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
import { listTechNews } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { formatEditorialDate } from "@/lib/cms/format";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Technology News & Engineering Insights | Chea Rotha",
  description:
    "Curated breakthroughs, research summaries, and engineering developments across AI, Machine Learning, Data Science, and Battery Energy Storage Systems.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

export default async function TechNewsPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeCategory = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const [allNews, siteData] = await Promise.all([
    listTechNews({ status: "published" }),
    getSiteData(),
  ]);
  const appearance = resolveAppearance(siteData.appearance);
  const header = appearance.hubHeaders.news;
  const backdrop = {
    src: appearance.pageBackdrops.news,
    alt: JAPAN_TAB_BACKDROPS.news.alt,
  };
  let news = allNews;
  if (activeCategory) {
    news = news.filter((n) =>
      n.category.toLowerCase().includes(activeCategory.toLowerCase()),
    );
  }
  if (search) {
    news = news.filter(
      (n) =>
        n.title.toLowerCase().includes(search) ||
        n.summary.toLowerCase().includes(search) ||
        n.category.toLowerCase().includes(search),
    );
  }

  const top = allNews[0];
  const featured = top
    ? { title: top.title, href: `/news/${top.slug}` as const }
    : undefined;

  const CATEGORIES = [
    { label: "All News", slug: "", count: allNews.length },
    {
      label: "AI & ML",
      slug: "intelligence",
      count: allNews.filter((n) =>
        n.category.toLowerCase().includes("intelligence"),
      ).length,
    },
    {
      label: "Battery Storage",
      slug: "storage",
      count: allNews.filter((n) => n.category.toLowerCase().includes("storage"))
        .length,
    },
    {
      label: "Software Engineering",
      slug: "software",
      count: allNews.filter((n) =>
        n.category.toLowerCase().includes("software"),
      ).length,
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
          { label: "curatedBriefings", value: allNews.length },
          { label: "focusAreas", value: 3 },
        ]}
        backdrop={backdrop}
        featured={featured}
      />

      <section id="directory" className="scroll-mt-16">
        <Container className="flex flex-col gap-10 py-12 sm:py-16">
          <HubFilterBar
            variant="tokyo"
            baseHref="/news#directory"
            activeCategory={activeCategory}
            categories={CATEGORIES}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search news briefings..."
          />

          {news.length === 0 ? (
            <EmptyStatePanel
              variant="tokyo"
              title="No briefings match your filter"
              description="Clear the category filter or try searching for AI, LFP, or Postgres."
              resetHref="/news#directory"
              resetLabel="View all briefings"
            />
          ) : (
            <div className={tokens.layout["feature-grid-2"]}>
              {news.map((item) => {
                const media = resolveMediaAsset(null, "news", [
                  item.category.replace(/\s+/g, "-"),
                  item.slug,
                ]);
                return (
                  <article
                    key={item.id}
                    className={cn(
                      tokens.overrides["project-card-shell"],
                      "flex h-full flex-col",
                    )}
                  >
                    <NextLink href={`/news/${item.slug}`} className="block">
                      <EditorialMediaFrame
                        src={media.src}
                        alt={media.alt}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        unoptimized={media.isPlaceholder}
                      />
                    </NextLink>

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge>{item.category}</Badge>
                            {item.isCuratedSummary ? (
                              <span className={tokens.overrides["badge-info"]}>
                                Curated Summary
                              </span>
                            ) : null}
                          </div>
                          <span className={tokens.overrides["card-meta"]}>
                            {formatEditorialDate(item.publishedAt)}
                          </span>
                        </div>

                        <NextLink
                          href={`/news/${item.slug}`}
                          className={tokens.overrides["link-hover"]}
                        >
                          <Text as="h2" variant="title-md">
                            {item.title}
                          </Text>
                        </NextLink>

                        <Text
                          variant="body-md"
                          tone="muted"
                          className="line-clamp-3 text-pretty"
                        >
                          {item.summary}
                        </Text>
                      </div>

                      <div
                        className={cn(
                          "mt-auto flex flex-wrap items-center justify-between gap-3 pt-4",
                          tokens.overrides["hairline-top"],
                        )}
                      >
                        <Button variant="secondary" size="small" asChild>
                          <NextLink href={`/news/${item.slug}`}>
                            Read brief
                            <Icon icon={ArrowRightIcon} />
                          </NextLink>
                        </Button>

                        {item.sourceUrl ? (
                          <Button variant="text-link" size="small" asChild>
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.sourceName || "Source"}
                              <Icon icon={LinkExternalIcon} />
                            </a>
                          </Button>
                        ) : null}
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
