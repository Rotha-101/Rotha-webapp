import type { Metadata } from "next";

import { ArticleCard } from "@/components/data-display/article-card";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import { Container } from "@/components/primitives/container";
import { TokyoPageHero } from "@/components/sections/tokyo-page-hero";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listArticleCategories, listArticles } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title:
    "Knowledge Hub — Technical Articles & Engineering Research | Chea Rotha",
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

  const orderedForShowcase = [...allArticles].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
  );

  const top = orderedForShowcase[0];
  const featured = top
    ? { title: top.title, href: `/articles/${top.slug}` as const }
    : undefined;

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
      <TokyoPageHero
        eyebrow="Articles"
        title="Knowledge Hub & Field Notes"
        summary="Browse and filter field notes across utility battery telemetry, econometric forecasting, machine learning, and data architecture."
        stats={[
          { label: "published articles", value: allArticles.length },
          { label: "topics covered", value: categories.length },
        ]}
        backdrop={JAPAN_TAB_BACKDROPS.articles}
        featured={featured}
      />

      <section id="directory" className="scroll-mt-16">
        <Container className="flex flex-col gap-10 py-12 sm:py-16">
          <HubFilterBar
            variant="tokyo"
            baseHref="/articles#directory"
            activeCategory={activeCategory}
            categories={filterTabs}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search articles or tags..."
          />

          {articles.length === 0 ? (
            <EmptyStatePanel
              variant="tokyo"
              title="No articles match your filter"
              description="Try clearing the topic filter or searching for another keyword such as BESS, forecasting, or Postgres."
              resetHref="/articles#directory"
              resetLabel="View all articles"
            />
          ) : (
            <div
              className={cn(
                articles.length % 3 === 0
                  ? tokens.layout["feature-grid-3"]
                  : tokens.layout["feature-grid-2"],
              )}
            >
              {articles.map((art, idx) => (
                <ArticleCard
                  key={art.id}
                  article={art}
                  index={idx}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
