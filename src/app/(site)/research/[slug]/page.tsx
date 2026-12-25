import { DownloadIcon, FileIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { TokyoDetailHero } from "@/components/data-display/tokyo-detail-hero";
import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { CopyButton } from "@/components/islands/copy-button";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { getResearchPaperBySlug, listResearchPapers } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { formatEditorialDate } from "@/lib/cms/format";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = await getResearchPaperBySlug(slug);
  if (!paper || paper.status !== "published") return { title: "Research Paper Not Found" };

  return {
    title: `${paper.title} | Research Publications — Chea Rotha`,
    description: paper.abstract,
    openGraph: {
      title: paper.title,
      description: paper.abstract,
      type: "article",
      authors: paper.authors,
      publishedTime: paper.publishedAt
        ? new Date(paper.publishedAt).toISOString()
        : undefined,
    },
  };
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const paper = await getResearchPaperBySlug(slug);
  if (!paper || paper.status !== "published") notFound();

  const [allPapers, siteData] = await Promise.all([
    listResearchPapers({ status: "published", limit: 4 }),
    getSiteData(),
  ]);
  const appearance = resolveAppearance(siteData.appearance);
  const related = allPapers.filter((p) => p.id !== paper.id).slice(0, 2);
  const backdrop = {
    src: appearance.pageBackdrops.research,
    alt: JAPAN_TAB_BACKDROPS.research.alt,
  };
  const publishedDate = formatEditorialDate(paper.publishedAt);

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoDetailHero
        backHref="/research"
        back="research"
        eyebrow={`${paper.category} · ${paper.readingTimeMinutes} min study`}
        title={paper.title}
        summary={
          paper.subtitle ||
          `${paper.authors.join(", ")} · ${paper.affiliations.join(" · ")}`
        }
        metaLine={`Published ${publishedDate}${paper.doi ? ` · DOI ${paper.doi}` : ""}`}
        backdropSrc={paper.coverUrl || backdrop.src}
        backdropAlt={backdrop.alt}
      />

      <Container className="py-10 sm:py-14 max-w-5xl flex flex-col gap-10">
        {/* Metadata, PDF & Citation Actions */}
        <Card surface="muted" className="p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className={tokens.overrides["card-meta"]}>Authors:</span>
              {paper.authors.map((author) => (
                <span key={author} className={tokens.overrides["count-strong"]}>
                  {author}
                </span>
              ))}
            </div>
            <p className={tokens.overrides["card-meta"]}>
              Affiliations: {paper.affiliations.join(" · ")}
            </p>
            {paper.publicationVenue ? (
              <p className={tokens.overrides["card-meta"]}>
                Venue: {paper.publicationVenue}
              </p>
            ) : null}
          </div>

          <div
            className={cn(
              "flex flex-wrap items-center gap-3 pt-4",
              tokens.overrides["hairline-top"],
            )}
          >
            {paper.pdfUrl ? (
              <Button variant="primary" size="small" asChild>
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon icon={DownloadIcon} />
                  Download Full PDF
                </a>
              </Button>
            ) : null}

            {paper.citationBibtex ? (
              <CopyButton
                value={paper.citationBibtex}
                label="Copy BibTeX Citation"
                copiedLabel="Citation Copied"
              />
            ) : null}
          </div>
        </Card>

        {/* Abstract & Keywords */}
        <Card surface="outlined" className="p-6 sm:p-8 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Icon icon={FileIcon} />
            <Text as="h2" variant="title-md">
              Abstract
            </Text>
          </div>
          <p className={tokens.overrides["article-body"]}>{paper.abstract}</p>
          <div
            className={cn(
              "flex flex-wrap items-center gap-2 pt-4",
              tokens.overrides["hairline-top"],
            )}
          >
            <span className={tokens.overrides["card-meta"]}>Keywords:</span>
            {paper.keywords.map((kw) => (
              <span key={kw} className={tokens.overrides["tag-pill"]}>
                {kw}
              </span>
            ))}
          </div>
        </Card>

        {/* Paper Content */}
        <article className="py-2">
          <RichMarkdown content={paper.content} />
        </article>

        {/* Citation Block */}
        {paper.citationBibtex ? (
          <Card surface="muted" className="p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <span className={tokens.overrides["card-meta"]}>
                CITE THIS STUDY (BIBTEX)
              </span>
              <CopyButton
                value={paper.citationBibtex}
                label="Copy"
                copiedLabel="Copied"
              />
            </div>
            {/* tabIndex: the BibTeX scrolls sideways, so keyboard users need to
                reach it (axe scrollable-region-focusable). */}
            <pre
              tabIndex={0}
              aria-label="BibTeX citation"
              className={tokens.overrides["code-pre"]}
            >
              <code>{paper.citationBibtex}</code>
            </pre>
          </Card>
        ) : null}

        {/* Lead Investigator Card */}
        <Card surface="outlined" className="p-6 flex items-start gap-4">
          <div className={tokens.overrides["article-author-chip"]}>CR</div>
          <div className="flex flex-col gap-1">
            <Text as="h3" variant="title-md">
              Chea Rotha
            </Text>
            <p className={tokens.overrides["card-meta"]}>
              Lead Investigator · B.Eng. Applied Mathematics & Statistics,
              Institute of Technology of Cambodia (ITC)
            </p>
            <Text variant="body-sm" tone="muted" className="pt-1">
              Focused on utility-scale battery energy storage telemetry analytics,
              LFP degradation modeling, and hybrid macroeconomic forecasting.
            </Text>
          </div>
        </Card>

        {/* Related Studies */}
        {related.length > 0 ? (
          <section
            aria-label="Related Research Studies"
            className={cn(
              "flex flex-col gap-5 pt-8",
              tokens.overrides["hairline-top"],
            )}
          >
            <h2 className={tokens.overrides["sketch-section-eyebrow"]}>
              Related Research Studies
            </h2>
            <div className={tokens.layout["feature-grid-2"]}>
              {related.map((rel) => (
                <Card
                  key={rel.id}
                  surface="outlined"
                  className="p-6 flex flex-col gap-3"
                >
                  <div>
                    <Badge>{rel.category}</Badge>
                  </div>
                  <NextLink
                    href={`/research/${rel.slug}`}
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
                    {rel.abstract}
                  </Text>
                </Card>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
