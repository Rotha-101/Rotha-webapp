import { ArrowLeftIcon, ClockIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/data-display/article-card";
import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { Badge } from "@/components/primitives/badge";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { resolveMediaAsset } from "@/content/placeholders";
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
  const related = allArticles.filter((a) => a.id !== article.id).slice(0, 2);
  const media = resolveMediaAsset(article.coverUrl, "articles", [
    article.slug,
    article.categorySlug,
  ]);
  const publishedDate = formatEditorialDate(
    article.publishedAt ?? article.createdAt,
  );
  const initials = article.authorName
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-10 sm:py-14 max-w-4xl flex flex-col gap-8">
        <NextLink
          href="/articles"
          className={cn(
            "inline-flex items-center gap-2 self-start",
            tokens.overrides["card-meta"],
            tokens.overrides["link-hover"],
          )}
        >
          <Icon icon={ArrowLeftIcon} />
          Back to Knowledge Hub
        </NextLink>

        <header
          className={cn(
            "flex flex-col gap-4 pb-6",
            tokens.overrides["hairline-bottom"],
          )}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge>{article.categoryName || "Engineering"}</Badge>
            <span
              className={cn(
                "inline-flex items-center gap-1",
                tokens.overrides["card-meta"],
              )}
            >
              <Icon icon={ClockIcon} />
              {article.readingTimeMinutes} min read
            </span>
          </div>

          <Text as="h1" variant="display-md" className="text-balance">
            {article.title}
          </Text>

          <p className={tokens.overrides["prose-lead"]}>{article.summary}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3">
              <div className={tokens.overrides["article-author-chip"]}>
                {initials || "CR"}
              </div>
              <div className="flex flex-col">
                <span className={tokens.typography["body-sm"]}>
                  {article.authorName}
                </span>
                <span className={tokens.overrides["card-meta"]}>
                  Published {publishedDate}
                </span>
              </div>
            </div>

            <span className={tokens.overrides["badge-code"]}>
              {article.viewCount} views
            </span>
          </div>
        </header>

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
