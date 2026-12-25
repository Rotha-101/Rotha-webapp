import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/data-display/article-card";
import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { TokyoDetailHero } from "@/components/data-display/tokyo-detail-hero";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { Container } from "@/components/primitives/container";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { getArticleBySlug, listArticles } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { formatEditorialDate } from "@/lib/cms/format";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || article.status !== "published") return { title: "Article Not Found" };

  return {
    title: `${article.title} | Chea Rotha`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedAt
        ? new Date(article.publishedAt).toISOString()
        : undefined,
      authors: [article.authorName],
      tags: article.tags,
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || article.status !== "published") notFound();

  const [allArticles, siteData] = await Promise.all([
    listArticles({ status: "published", limit: 4 }),
    getSiteData(),
  ]);
  const appearance = resolveAppearance(siteData.appearance);
  const ordered = [...allArticles].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
  );
  const related = ordered.filter((a) => a.id !== article.id).slice(0, 2);
  const backdrop = {
    src: appearance.pageBackdrops.articles,
    alt: JAPAN_TAB_BACKDROPS.articles.alt,
  };
  const media = resolveMediaAsset(article.coverUrl, "articles", [
    article.slug,
    article.categorySlug,
  ]);
  const publishedDate = formatEditorialDate(
    article.publishedAt ?? article.createdAt,
  );

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoDetailHero
        backHref="/articles"
        back="articles"
        eyebrow={`${article.categoryName || "Engineering"} · ${article.readingTimeMinutes} min read`}
        title={article.title}
        summary={article.summary}
        metaLine={`${article.authorName} · Published ${publishedDate} · ${article.viewCount} views`}
        backdropSrc={article.coverUrl || backdrop.src}
        backdropAlt={backdrop.alt}
      />

      <Container className="flex max-w-4xl flex-col gap-8 py-10 sm:py-14">
        <EditorialMediaFrame
          src={media.src}
          alt={media.alt}
          sizes="(min-width: 1024px) 896px, 100vw"
          variant="hero"
          sketch
          priority
          unoptimized={media.isPlaceholder}
          caption={`${article.categoryName || "Engineering"} · ${publishedDate}`}
        />

        <article className="py-2">
          <RichMarkdown content={article.content} variant="sketch" />
        </article>

        {article.tags.length > 0 ? (
          <div
            className={cn(
              "flex flex-wrap items-center gap-2 pt-6",
              tokens.overrides["article-sketch-divider"],
            )}
          >
            <span className={tokens.overrides["card-meta"]}>Tags:</span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className={tokens.overrides["article-sketch-tag"]}
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}

        {related.length > 0 ? (
          <section
            aria-label="Related Technical Reads"
            className={cn(
              "mt-4 flex flex-col gap-6 pt-8",
              tokens.overrides["article-sketch-divider"],
            )}
          >
            <h2 className={tokens.overrides["sketch-section-eyebrow"]}>
              Related Technical Reads
            </h2>
            <div className={tokens.layout["feature-grid-2"]}>
              {related.map((rel, idx) => (
                <ArticleCard
                  key={rel.id}
                  article={rel}
                  index={idx}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
