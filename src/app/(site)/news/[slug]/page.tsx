import { ArrowRightIcon, LinkExternalIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { TokyoDetailHero } from "@/components/data-display/tokyo-detail-hero";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { getTechNewsBySlug, listTechNews } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { formatEditorialDate } from "@/lib/cms/format";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await getTechNewsBySlug(slug);
  if (!item || item.status !== "published") return { title: "News Brief Not Found" };

  return {
    title: `${item.title} | Tech Insights — Chea Rotha`,
    description: item.summary,
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getTechNewsBySlug(slug);
  if (!item || item.status !== "published") notFound();

  const [allNews, siteData] = await Promise.all([
    listTechNews({ status: "published" }),
    getSiteData(),
  ]);
  const appearance = resolveAppearance(siteData.appearance);
  const related = allNews.filter((n) => n.id !== item.id).slice(0, 2);
  const backdrop = {
    src: appearance.pageBackdrops.news,
    alt: JAPAN_TAB_BACKDROPS.news.alt,
  };
  const media = resolveMediaAsset(null, "news", [
    item.category.replace(/\s+/g, "-"),
    item.slug,
  ]);
  const published = formatEditorialDate(item.publishedAt);

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoDetailHero
        backHref="/news"
        back="news"
        eyebrow={`${item.category} · ${published}`}
        title={item.title}
        summary={item.summary}
        metaLine={`Curated Engineering Analysis · Source: ${item.sourceName || "Industry Publication"}`}
        backdropSrc={backdrop.src}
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
          caption={`${item.category} · Published ${published}`}
        />

        <article className="py-2">
          <RichMarkdown content={item.content} />
        </article>

        {item.sourceUrl ? (
          <Card
            surface="muted"
            className="p-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-col gap-1">
              <span className={tokens.overrides["card-meta"]}>
                Original Publication Source
              </span>
              <Text as="p" variant="title-sm">
                {item.sourceName || "External Reference"}
              </Text>
            </div>
            <Button variant="primary" size="small" asChild>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read original source
                <Icon icon={LinkExternalIcon} />
              </a>
            </Button>
          </Card>
        ) : null}

        {related.length > 0 ? (
          <section
            aria-label="More Tech Briefs"
            className={cn(
              "flex flex-col gap-5 pt-8",
              tokens.overrides["hairline-top"],
            )}
          >
            <h2 className={tokens.overrides["sketch-section-eyebrow"]}>
              More Industry Briefs
            </h2>
            <div className={tokens.layout["feature-grid-2"]}>
              {related.map((rel) => (
                <Card
                  key={rel.id}
                  surface="outlined"
                  className="p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <div>
                      <Badge>{rel.category}</Badge>
                    </div>
                    <NextLink
                      href={`/news/${rel.slug}`}
                      className={tokens.overrides["link-hover"]}
                    >
                      <Text as="h3" variant="title-md">
                        {rel.title}
                      </Text>
                    </NextLink>
                    <Text
                      variant="body-sm"
                      tone="muted"
                      className="line-clamp-2"
                    >
                      {rel.summary}
                    </Text>
                  </div>
                  <NextLink
                    href={`/news/${rel.slug}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-sm font-medium",
                      tokens.overrides["link-hover"],
                    )}
                  >
                    Read brief
                    <Icon icon={ArrowRightIcon} />
                  </NextLink>
                </Card>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
