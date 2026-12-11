import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/data-display/article-card";
import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { JapanDetailHero } from "@/components/data-display/japan-detail-hero";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { Container } from "@/components/primitives/container";
import { Text } from "@/components/primitives/text";
import { JAPAN_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { getArticleBySlug, listArticles } from "@/lib/cms/admin-queries";
import { formatEditorialDate } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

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
  if (!article) notFound();

  const allArticles = await listArticles({ status: "published", limit: 4 });
  const ordered = [...allArticles].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
  );
  const related = ordered.filter((a) => a.id !== article.id).slice(0, 2);
  const articleIdx = Math.max(
    0,
    ordered.findIndex((a) => a.id === article.id),
  );
  const backdrop = JAPAN_BACKDROPS[articleIdx % JAPAN_BACKDROPS.length];
  const media = resolveMediaAsset(article.coverUrl, "articles", [
    article.slug,
    article.categorySlug,
  ]);
  const publishedDate = formatEditorialDate(
    article.publishedAt ?? article.createdAt,
  );

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <JapanDetailHero
        backHref="/articles"
        backLabel="Back to Articles"
        eyebrow={`${article.categoryName || "Engineering"} · ${article.readingTimeMinutes} min read`}
        title={article.title}
        summary={article.summary}
        metaLine={`${article.authorName} · Published ${publishedDate} · ${article.viewCount} views`}
        backdropSrc={article.coverUrl || backdrop.src}
        backdropAlt={backdrop.alt}
      />

      <Container className="py-10 sm:py-14 max-w-4xl flex flex-col gap-8">
        <EditorialMediaFrame
          src={media.src}
          alt={media.alt}
          sizes="(min-width: 1024px) 896px, 100vw"
          variant="hero"
          priority
          unoptimized={media.isPlaceholder}
          caption={`${article.categoryName || "Engineering"} · ${publishedDate}`}
        />

        <article className="py-2">
          <RichMarkdown content={article.content} />
        </article>

        {article.tags.length > 0 ? (
          <div
            className={cn(
              "flex flex-wrap items-center gap-2 pt-6",
              tokens.overrides["hairline-top"],
            )}
          >
            <span className={tokens.overrides["card-meta"]}>Tags:</span>
            {article.tags.map((tag) => (
              <span key={tag} className={tokens.overrides["tag-pill"]}>
                #{tag}
              </span>
            ))}
          </div>
        ) : null}

        {related.length > 0 ? (
          <section
            aria-label="Related Technical Reads"
            className={cn(
              "flex flex-col gap-5 mt-4 pt-8",
              tokens.overrides["hairline-top"],
            )}
          >
            <Text as="h2" variant="title-lg">
              Related Technical Reads
            </Text>
            <div className={tokens.layout["feature-grid-2"]}>
              {related.map((rel) => (
                <ArticleCard
                  key={rel.id}
                  article={rel}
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
