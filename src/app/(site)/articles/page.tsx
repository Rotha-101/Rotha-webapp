import type { Metadata } from "next";

import { ArticleCard } from "@/components/data-display/article-card";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import {
  JapanScenicShowcase,
  type JapanShowcaseSlide,
} from "@/components/islands/japan-scenic-showcase";
import { Container } from "@/components/primitives/container";
import { HubHeader } from "@/components/sections/hub-header";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listArticleCategories, listArticles } from "@/lib/cms/admin-queries";
import { formatEditorialDate } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Knowledge Hub — Technical Articles & Engineering Research | Chea Rotha",
  description:
    "Long-form technical articles, time-series forecasting benchmarks, battery energy storage analytics, and machine learning pipelines by Chea Rotha.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

const SHORT_LABELS: Record<string, string> = {
  "longitudinal-bess-scada-telemetry-analytics": "BESS Telemetry",
  "hybrid-xgboost-lstm-sarimax-inflation-forecasting": "Econometrics",
  "production-feature-engineering-hydro-wind-forecasting": "ML Pipelines",
  "designing-high-throughput-postgres-timeseries-schemas": "Data Systems",
};

function extractInsightExcerpt(content: string): {
  heading: string;
  paragraph: string;
} {
  const withoutCode = content.replace(/```[\s\S]*?```/g, "").replace(/\$\$[\s\S]*?\$\$/g, "");
  const h2Match = withoutCode.match(/^##\s+(.+)$/m);
  const heading = h2Match ? h2Match[1].trim() : "Key Focus & Architecture";

  const blocks = withoutCode
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(
      (b) =>
        b.length > 40 &&
        !b.startsWith("#") &&
        !b.startsWith(">") &&
        !b.startsWith("-") &&
        !b.startsWith("1."),
    );

  const secondary = blocks[1] || blocks[0] || "Engineering field notes, reproducible benchmarks, and production code.";
  return { heading, paragraph: secondary.replace(/\*\*/g, "") };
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
    (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
  );

  const showcaseSlides: JapanShowcaseSlide[] = orderedForShowcase
    .slice(0, 4)
    .map((art, idx) => {
      const backdrop = JAPAN_TAB_BACKDROPS.articles;
      const insight = extractInsightExcerpt(art.content);
      const published = formatEditorialDate(art.publishedAt ?? art.createdAt);
      const shortLabel =
        SHORT_LABELS[art.slug] ||
        art.tags[0] ||
        art.categoryName?.split(" ")[0] ||
        `Article ${idx + 1}`;

      return {
        id: art.id,
        shortLabel,
        title: art.title,
        summary: art.summary,
        sectionHeading: insight.heading,
        sectionBody: insight.paragraph,
        footerLead: `${art.categoryName || "Engineering"} · ${published} — `,
        footerHighlight: `Read full article (${art.readingTimeMinutes} min)`,
        ctaHref: `/articles/${art.slug}`,
        backdropSrc: art.coverUrl || backdrop.src,
        backdropAlt: backdrop.alt,
      };
    });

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
      {showcaseSlides.length > 0 ? (
        <JapanScenicShowcase
          brandMark="articles."
          ariaLabel="Featured technical articles showcase"
          topLinks={[
            { label: "Archive", href: "#directory" },
            { label: "Tutorials", href: "/tutorials" },
            { label: "Research", href: "/research" },
          ]}
          slides={showcaseSlides}
        />
      ) : null}

      <section id="directory" className="scroll-mt-16">
        <Container className="py-12 sm:py-16 flex flex-col gap-10">
          <HubHeader
            variant="sketch"
            eyebrow="Articles"
            eyebrowNote="Applied Data Science & Systems Engineering."
            title="Knowledge Hub & Field Notes"
            description="Browse and filter field notes across utility battery telemetry, econometric forecasting, machine learning, and data architecture."
            stats={[
              { label: "published articles", value: allArticles.length },
              { label: "topics covered", value: categories.length },
            ]}
          />

          <HubFilterBar
            variant="sketch"
            baseHref="/articles#directory"
            activeCategory={activeCategory}
            categories={filterTabs}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search articles or tags..."
          />

          {articles.length === 0 ? (
            <EmptyStatePanel
              variant="sketch"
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
                  variant="sketch"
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
