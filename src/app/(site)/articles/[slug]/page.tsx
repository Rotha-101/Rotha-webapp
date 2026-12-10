import { ArrowLeftIcon, ClockIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NextLink from "next/link";

import { CodeBlock } from "@/components/primitives/code-block";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { getArticleBySlug, listArticles } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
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
      publishedTime: article.publishedAt ? new Date(article.publishedAt).toISOString() : undefined,
      authors: [article.authorName],
      tags: article.tags,
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const allArticles = await listArticles({ status: "published", limit: 3 });
  const related = allArticles.filter((a) => a.id !== article.id).slice(0, 2);

  // Parse markdown code blocks and paragraphs
  const renderContent = (content: string) => {
    const parts = content.split(/(```[a-z]*\n[\s\S]*?\n```)/g);
    return parts.map((part, index) => {
      const codeMatch = part.match(/```([a-z]*)\n([\s\S]*?)\n```/);
      if (codeMatch) {
        const lang = codeMatch[1] || "python";
        const code = codeMatch[2];
        return <CodeBlock key={index} code={code} language={lang} />;
      }

      // Render regular markdown text
      const lines = part.split("\n\n");
      return (
        <div key={index} className="flex flex-col gap-4">
          {lines.map((line, lIdx) => {
            const trimmed = line.trim();
            if (!trimmed) return null;
            if (trimmed.startsWith("# ")) {
              return (
                <Text key={lIdx} as="h1" variant="display-sm" className="mt-6 mb-2">
                  {trimmed.replace("# ", "")}
                </Text>
              );
            }
            if (trimmed.startsWith("## ")) {
              return (
                <Text key={lIdx} as="h2" variant="title-lg" className="mt-6 mb-2 border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  {trimmed.replace("## ", "")}
                </Text>
              );
            }
            if (trimmed.startsWith("### ")) {
              return (
                <Text key={lIdx} as="h3" variant="title-md" className="mt-4 mb-1">
                  {trimmed.replace("### ", "")}
                </Text>
              );
            }
            return (
              <p key={lIdx} className={cn(tokens.typography["body-md"], "leading-relaxed text-neutral-800 dark:text-neutral-200")}>
                {trimmed}
              </p>
            );
          })}
        </div>
      );
    });
  };

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 max-w-5xl 2xl:max-w-6xl flex flex-col gap-8">
        {/* Navigation Breadcrumb */}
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

        {/* Article Header */}
        <header className="flex flex-col gap-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>
              {article.categoryName || "Engineering"}
            </span>
            <span className="flex items-center gap-1 text-xs text-neutral-500">
              <Icon icon={ClockIcon} />
              {article.readingTimeMinutes} min read
            </span>
          </div>

          <Text as="h1" variant="display-sm">
            {article.title}
          </Text>

          <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"])}>
            {article.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center font-bold text-sm">
                CR
              </div>
              <div className="flex flex-col">
                <span className={cn(tokens.typography["body-sm"], tokens.overrides["count-strong"])}>
                  {article.authorName}
                </span>
                <span className={tokens.overrides["card-meta"]}>
                  Published {formatAuditTimestamp(article.publishedAt || article.createdAt)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={tokens.overrides["badge-code"]}>
                {article.viewCount} views
              </span>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className="flex flex-col gap-6 py-4">
          {renderContent(article.content)}
        </article>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <span className={tokens.overrides["card-meta"]}>Tags:</span>
          {article.tags.map((t) => (
            <span key={t} className={tokens.overrides["tag-pill"]}>
              #{t}
            </span>
          ))}
        </div>

        {/* Related Articles */}
        {related.length ? (
          <div className="flex flex-col gap-4 mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-800">
            <Text as="h3" variant="title-md">
              Related Technical Reads
            </Text>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {related.map((rel) => (
                <NextLink
                  key={rel.id}
                  href={`/articles/${rel.slug}`}
                  className={cn(tokens.overrides["admin-panel"], tokens.overrides["button-secondary-hover"], "p-5 flex flex-col gap-2")}
                >
                  <span className={tokens.overrides["badge-code"]}>{rel.categoryName}</span>
                  <h4 className={cn(tokens.typography["body-md"], tokens.overrides["count-strong"])}>
                    {rel.title}
                  </h4>
                  <p className={cn(tokens.typography["body-sm"], tokens.overrides["text-muted"], "line-clamp-2")}>
                    {rel.summary}
                  </p>
                </NextLink>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
