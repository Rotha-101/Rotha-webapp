import { LinkExternalIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { listTechNews } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Technology News & Engineering Insights | Chea Rotha",
  description:
    "Curated breakthroughs, research summaries, and engineering developments across AI, Machine Learning, Data Science, and Battery Energy Storage Systems.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string }>;
}

export default async function TechNewsPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeCategory = resolved.category || "";

  const allNews = await listTechNews();
  const news = activeCategory
    ? allNews.filter((n) => n.category.toLowerCase().includes(activeCategory.toLowerCase()))
    : allNews;

  const CATEGORIES = [
    { label: "All News", slug: "" },
    { label: "AI & ML", slug: "intelligence" },
    { label: "Battery Energy Storage", slug: "storage" },
    { label: "Software Engineering", slug: "software" },
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-12">
        {/* News Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>TECH INSIGHTS</span>
            <span className={tokens.overrides["card-meta"]}>Industry Intelligence & Research Summaries</span>
          </div>
          <Text as="h1" variant="display-sm">
            Technology News & Energy Innovations
          </Text>
          <Text variant="body-md" className={tokens.overrides["text-muted"]}>
            Curated analysis of technological advancements, academic preprints, and real-world grid storage deployments vetted by Chea Rotha.
          </Text>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          {CATEGORIES.map((cat) => (
            <NextLink
              key={cat.slug}
              href={cat.slug ? `/news?category=${cat.slug}` : "/news"}
              className={cn(
                tokens.overrides["tag-pill"],
                activeCategory === cat.slug ? tokens.overrides["thumb-selected"] : tokens.overrides["button-secondary-hover"],
              )}
            >
              {cat.label}
            </NextLink>
          ))}
        </div>

        {/* News Items Feed */}
        <div className="flex flex-col gap-6 max-w-5xl">
          {news.map((item) => (
            <article
              key={item.id}
              className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-4 p-8 border hover:border-neutral-900 dark:hover:border-white transition-all")}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={tokens.overrides["badge-code"]}>{item.category}</span>
                <span className={tokens.overrides["card-meta"]}>
                  Published {formatAuditTimestamp(item.publishedAt)}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["text-ink"])}>
                  {item.title}
                </h2>
                <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"])}>
                  {item.summary}
                </p>
              </div>

              <div className="pt-2 text-sm sm:text-base leading-relaxed text-neutral-800 dark:text-neutral-200">
                <p className="whitespace-pre-wrap">{item.content}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  {item.isCuratedSummary ? (
                    <span className={tokens.overrides["badge-info"]}>Research Summary</span>
                  ) : null}
                  {item.sourceName ? (
                    <span>Source: <strong>{item.sourceName}</strong></span>
                  ) : null}
                </div>

                {item.sourceUrl ? (
                  <Button variant="secondary" asChild className="shrink-0">
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Original source
                      <Icon icon={LinkExternalIcon} />
                    </a>
                  </Button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
