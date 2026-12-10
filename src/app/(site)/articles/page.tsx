import { ArrowRightIcon, ClockIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { listArticleCategories, listArticles } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Knowledge Hub — Technical Articles & Engineering Research | Chea Rotha",
  description:
    "Long-form technical articles, time-series forecasting benchmarks, battery energy storage analytics, and machine learning pipelines by Chea Rotha.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

export default async function ArticlesHubPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeCategory = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const [categories, allArticles] = await Promise.all([
    listArticleCategories(),
    listArticles({ status: "published" }),
  ]);

  let articles = allArticles;
  if (activeCategory) {
    articles = articles.filter((a) => a.categorySlug === activeCategory);
  }
  if (search) {
    articles = articles.filter(
      (a) =>
        a.title.toLowerCase().includes(search) ||
        a.summary.toLowerCase().includes(search) ||
        a.tags.some((t) => t.toLowerCase().includes(search)),
    );
  }

  const featured = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a.id !== featured?.id);

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-12">
        {/* Hub Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>KNOWLEDGE HUB</span>
            <span className={tokens.overrides["card-meta"]}>Medium-Inspired Technical Publishing</span>
          </div>
          <Text as="h1" variant="display-sm">
            Technical Articles, Research & Engineering Whitepapers
          </Text>
          <Text variant="body-md" className={tokens.overrides["text-muted"]}>
            Deep dives into battery energy storage telemetry, econometric time-series forecasting, and scalable machine learning pipelines from industry experience.
          </Text>
        </div>

        {/* Categories & Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <NextLink
            href="/articles"
            className={cn(
              tokens.overrides["tag-pill"],
              !activeCategory ? tokens.overrides["thumb-selected"] : tokens.overrides["button-secondary-hover"],
            )}
          >
            All Topics ({allArticles.length})
          </NextLink>
          {categories.map((cat) => (
            <NextLink
              key={cat.id}
              href={`/articles?category=${cat.slug}`}
              className={cn(
                tokens.overrides["tag-pill"],
                activeCategory === cat.slug ? tokens.overrides["thumb-selected"] : tokens.overrides["button-secondary-hover"],
              )}
            >
              {cat.name}
            </NextLink>
          ))}
        </div>

        {/* Featured Article Hero */}
        {featured ? (
          <article className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-6 p-8 border-2")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={tokens.overrides["badge-success"]}>FEATURED ARTICLE</span>
              <span className={tokens.overrides["card-meta"]}>
                {featured.categoryName} · {featured.readingTimeMinutes} min read
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <NextLink href={`/articles/${featured.slug}`}>
                <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["link-hover"])}>
                  {featured.title}
                </h2>
              </NextLink>
              <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"])}>
                {featured.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-3">
                <span className={cn(tokens.overrides["card-meta"], tokens.overrides["count-strong"])}>
                  By {featured.authorName}
                </span>
                <span className={tokens.overrides["card-meta"]}>·</span>
                <span className={tokens.overrides["card-meta"]}>
                  Published {formatAuditTimestamp(featured.publishedAt || featured.createdAt)}
                </span>
              </div>
              <Button variant="text-link" asChild>
                <NextLink href={`/articles/${featured.slug}`}>
                  Read full article
                  <Icon icon={ArrowRightIcon} />
                </NextLink>
              </Button>
            </div>
          </article>
        ) : null}

        {/* Grid of Remaining Articles */}
        {rest.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((art) => (
              <article
                key={art.id}
                className={cn(tokens.overrides["admin-panel"], "flex flex-col justify-between gap-6 p-6")}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span className={tokens.overrides["badge-code"]}>{art.categoryName || "AI/ML"}</span>
                    <span className="flex items-center gap-1">
                      <Icon icon={ClockIcon} />
                      {art.readingTimeMinutes}m read
                    </span>
                  </div>

                  <NextLink href={`/articles/${art.slug}`}>
                    <h3 className={cn(tokens.typography["title-md"], tokens.overrides["link-hover"])}>
                      {art.title}
                    </h3>
                  </NextLink>

                  <p className={cn(tokens.typography["body-sm"], tokens.overrides["text-muted"], "line-clamp-3")}>
                    {art.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <div className="flex flex-wrap gap-1.5">
                    {art.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className={tokens.overrides["badge-code"]}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={tokens.overrides["card-meta"]}>By {art.authorName}</span>
                    <Button variant="text-link" asChild>
                      <NextLink href={`/articles/${art.slug}`}>
                        Read
                        <Icon icon={ArrowRightIcon} />
                      </NextLink>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </div>
  );
}
