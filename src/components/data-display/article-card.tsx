import { ArrowRightIcon, ClockIcon } from "@primer/octicons-react";
import NextLink from "next/link";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { formatEditorialDate } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export type ArticleSummaryDto = {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly summary: string;
  readonly categoryName: string | null;
  readonly categorySlug: string | null;
  readonly coverUrl: string | null;
  readonly tags: readonly string[];
  readonly authorName: string;
  readonly readingTimeMinutes: number;
  readonly publishedAt: Date | null;
  readonly createdAt: Date;
};

const ARTICLE_SKETCH_VARIANTS = [
  tokens.overrides["article-sketch-teal"],
  tokens.overrides["article-sketch-sky"],
  tokens.overrides["article-sketch-gold"],
] as const;

type ArticleCardProps = {
  article: ArticleSummaryDto;
  sizes: string;
  featured?: boolean;
  index?: number;
  variant?: "default" | "sketch";
  className?: string;
};

export function ArticleCard({
  article,
  sizes,
  featured = false,
  index = 0,
  variant = "default",
  className,
}: ArticleCardProps) {
  const media = resolveMediaAsset(article.coverUrl, "articles", [
    article.slug,
    article.categorySlug,
  ]);
  const publishedDate = formatEditorialDate(
    article.publishedAt ?? article.createdAt,
  );
  const isSketch = variant === "sketch";
  const sketchClass =
    ARTICLE_SKETCH_VARIANTS[index % ARTICLE_SKETCH_VARIANTS.length];

  const shellClass = featured
    ? cn(
        tokens.overrides["article-lead-card"],
        isSketch && sketchClass,
      )
    : isSketch
      ? sketchClass
      : cn(tokens.overrides["project-card-shell"], "flex h-full flex-col");

  const mediaFrame = (
    <EditorialMediaFrame
      src={media.src}
      alt={media.alt}
      sizes={sizes}
      variant={featured ? "flush-featured" : "flush"}
      priority={featured}
      unoptimized={media.isPlaceholder}
    />
  );

  return (
    <article className={cn(shellClass, className)}>
      <NextLink
        href={`/articles/${article.slug}`}
        className={cn(
          "block",
          featured && "lg:col-span-7",
          isSketch && !featured && tokens.overrides["article-sketch-media-wrap"],
        )}
        aria-label={article.title}
      >
        {isSketch && !featured ? (
          <div className={tokens.overrides["article-sketch-media-frame"]}>
            {mediaFrame}
          </div>
        ) : (
          mediaFrame
        )}
      </NextLink>

      <div
        className={cn(
          tokens.overrides["project-card-body"],
          featured && "lg:col-span-5",
        )}
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {featured ? (
                <span className={tokens.overrides["project-featured-badge"]}>
                  <span className={tokens.overrides["availability-dot"]} />
                  Featured Article
                </span>
              ) : null}
              {isSketch ? (
                <span className={tokens.overrides["article-sketch-category"]}>
                  {article.categoryName || "Engineering"}
                </span>
              ) : (
                <Badge>{article.categoryName || "Engineering"}</Badge>
              )}
            </div>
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

          <NextLink
            href={`/articles/${article.slug}`}
            className={tokens.overrides["link-hover"]}
          >
            <Text
              as={featured ? "h2" : "h3"}
              variant={featured ? "title-lg" : "title-md"}
            >
              {article.title}
            </Text>
          </NextLink>

          <Text
            variant="body-md"
            tone="muted"
            className={cn("text-pretty", !featured && "line-clamp-3")}
          >
            {article.summary}
          </Text>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          {article.tags.length > 0 ? (
            <ul role="list" className="flex flex-wrap gap-1.5">
              {article.tags.slice(0, 3).map((tag) => (
                <li key={tag}>
                  <span
                    className={
                      isSketch
                        ? tokens.overrides["article-sketch-tag"]
                        : tokens.overrides["badge-code"]
                    }
                  >
                    #{tag}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}

          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-3 pt-3.5",
              isSketch
                ? tokens.overrides["article-sketch-divider"]
                : tokens.overrides["hairline-top"],
            )}
          >
            <span className={tokens.overrides["card-meta"]}>
              {article.authorName} · {publishedDate}
            </span>

            {isSketch ? (
              <NextLink
                href={`/articles/${article.slug}`}
                className={tokens.overrides["hub-sketch-btn"]}
              >
                {featured ? "Read article" : "Read"}
                <Icon icon={ArrowRightIcon} />
              </NextLink>
            ) : (
              <Button variant="secondary" asChild>
                <NextLink href={`/articles/${article.slug}`}>
                  {featured ? "Read article" : "Read"}
                  <Icon icon={ArrowRightIcon} />
                </NextLink>
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
