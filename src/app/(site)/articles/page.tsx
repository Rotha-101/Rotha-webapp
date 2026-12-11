import type { Metadata } from "next";

import { ArticleCard } from "@/components/data-display/article-card";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import { Container } from "@/components/primitives/container";
import { HubHeader } from "@/components/sections/hub-header";
import * as tokens from "@/design/tokens";
import { listArticleCategories, listArticles } from "@/lib/cms/admin-queries";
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

  const showLeadSplit = !activeCategory && !search && articles.length > 1;
  const featured = showLeadSplit
    ? articles.find((a) => a.featured) || articles[0]
    : undefined;
  const gridArticles = featured
    ? articles.filter((a) => a.id !== featured.id)
    : articles;

  const filterTabs = [
    { label: "All Topics", slug: "", count: allArticles.length },
    ...categories.map((cat) => ({
      label: cat.name,
      slug: cat.slug,
      count: allArticles.filter((a) => a.categorySlug === cat.slug).length,
    })),
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-10">
        <HubHeader
          eyebrow="Knowledge Hub"
          eyebrowNote="Applied Data Science & Systems Engineering"
          title="Technical Articles & Engineering Whitepapers"
          description="Deep dives into utility-scale battery energy storage telemetry, econometric time-series forecasting, and production machine learning pipelines."
          stats={[
            { label: "Published articles", value: allArticles.length },
            { label: "Topics covered", value: categories.length },
          ]}
        />

        <HubFilterBar
          baseHref="/articles"
          activeCategory={activeCategory}
          categories={filterTabs}
          searchQuery={resolved.search ?? ""}
          searchPlaceholder="Search articles or tags..."
        />

        {articles.length === 0 ? (
          <EmptyStatePanel
            title="No articles match your filter"
            description="Try clearing the topic filter or searching for another keyword such as BESS, forecasting, or Postgres."
            resetHref="/articles"
            resetLabel="View all articles"
          />
        ) : (
          <div className="flex flex-col gap-8">
            {featured ? (
              <ArticleCard
                article={featured}
                featured
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            ) : null}

            {gridArticles.length > 0 ? (
              <div
                className={cn(
                  gridArticles.length === 3
                    ? tokens.layout["feature-grid-3"]
                    : tokens.layout["feature-grid-2"],
                )}
              >
                {gridArticles.map((art) => (
                  <ArticleCard
                    key={art.id}
                    article={art}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </Container>
    </div>
  );
}
