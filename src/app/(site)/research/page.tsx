import { ArrowRightIcon, DownloadIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import {
  JapanScenicShowcase,
  type JapanShowcaseSlide,
} from "@/components/islands/japan-scenic-showcase";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { HubHeader } from "@/components/sections/hub-header";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listResearchPapers } from "@/lib/cms/admin-queries";
import { formatEditorialDate } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Research Papers & Academic Studies | Chea Rotha",
  description:
    "Peer-reviewed engineering investigations, battery energy storage telemetry benchmarks, and applied macroeconomic time-series research by Chea Rotha.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

const PAPER_SHORT_LABELS: Record<string, string> = {
  "longitudinal-degradation-modeling-utility-scale-lfp-bess": "LFP BESS Study",
  "macroeconomic-forecasting-hybrid-machine-learning-cambodia": "Inflation ML",
  "multivariate-geospatial-crop-yield-prediction-southeast-asia": "Geospatial ML",
};

export default async function ResearchHubPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeCategory = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const allPapers = await listResearchPapers({ status: "published" });

  let papers = allPapers;
  if (activeCategory) {
    papers = papers.filter((p) =>
      p.category.toLowerCase().includes(activeCategory.toLowerCase()),
    );
  }
  if (search) {
    papers = papers.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.abstract.toLowerCase().includes(search) ||
        p.keywords.some((k) => k.toLowerCase().includes(search)) ||
        p.authors.some((a) => a.toLowerCase().includes(search)),
    );
  }

  const ordered = [...papers].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
  );
  const backdrop = JAPAN_TAB_BACKDROPS.research;
  const showcaseOrdered = [...allPapers].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder,
  );

  const showcaseSlides: JapanShowcaseSlide[] = showcaseOrdered
    .slice(0, 4)
    .map((paper, idx) => ({
      id: paper.id,
      shortLabel:
        PAPER_SHORT_LABELS[paper.slug] ||
        paper.category.split(" ").slice(0, 2).join(" ") ||
        `Paper ${idx + 1}`,
      title: paper.title,
      summary: paper.abstract.slice(0, 240).trimEnd() + "...",
      sectionHeading: paper.publicationVenue || "Technical Research Series",
      sectionBody:
        paper.subtitle ||
        `Authors: ${paper.authors.join(", ")} · ${paper.affiliations.join(" · ")}`,
      footerLead: `${paper.doi ? `DOI ${paper.doi} · ` : ""}${formatEditorialDate(paper.publishedAt)} — `,
      footerHighlight: `Read full paper (${paper.readingTimeMinutes} min) →`,
      ctaHref: `/research/${paper.slug}`,
      backdropSrc: paper.coverUrl || backdrop.src,
      backdropAlt: backdrop.alt,
    }));

  const CATEGORIES = [
    { label: "All Publications", slug: "", count: allPapers.length },
    {
      label: "Energy Storage & BESS",
      slug: "storage",
      count: allPapers.filter((p) => p.category.toLowerCase().includes("storage")).length,
    },
    {
      label: "Time Series & Econometrics",
      slug: "econometrics",
      count: allPapers.filter((p) => p.category.toLowerCase().includes("econometrics")).length,
    },
    {
      label: "Applied ML",
      slug: "machine learning",
      count: allPapers.filter((p) => p.category.toLowerCase().includes("machine learning")).length,
    },
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      {showcaseSlides.length > 0 ? (
        <JapanScenicShowcase
          brandMark="research."
          ariaLabel="Published engineering research papers showcase"
          topLinks={[
            { label: "Publications", href: "#directory" },
            { label: "Projects", href: "/projects" },
            { label: "Articles", href: "/articles" },
          ]}
          slides={showcaseSlides}
        />
      ) : null}

      <section id="directory" className="scroll-mt-16">
        <Container className="py-12 sm:py-16 flex flex-col gap-10">
          <HubHeader
            variant="sketch"
            eyebrow="Research"
            eyebrowNote="Peer-Reviewed & Technical Working Papers"
            title="Research Publications & Engineering Studies"
            description="Empirical investigations into high-frequency LFP battery degradation dynamics, hybrid macroeconomic forecasting, and geospatial machine learning."
            stats={[
              { label: "Published studies", value: allPapers.length },
              { label: "Open preprints", value: allPapers.length },
            ]}
          />

          <HubFilterBar
            baseHref="/research#directory"
            activeCategory={activeCategory}
            categories={CATEGORIES}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search papers, DOI, keywords..."
          />

          {ordered.length === 0 ? (
            <EmptyStatePanel
              title="No research studies match your filter"
              description="Clear the topic filter or search for BESS, SARIMAX, or Geospatial."
              resetHref="/research#directory"
              resetLabel="View all publications"
            />
          ) : (
            <div className={tokens.layout["feature-grid-2"]}>
              {ordered.map((paper) => {
                const media = resolveMediaAsset(paper.coverUrl, "research", [
                  paper.slug,
                  paper.category,
                ]);
                return (
                  <article
                    key={paper.id}
                    className={cn(
                      tokens.overrides["project-card-shell"],
                      "flex h-full flex-col",
                    )}
                  >
                    <NextLink href={`/research/${paper.slug}`} className="block">
                      <EditorialMediaFrame
                        src={media.src}
                        alt={media.alt}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        unoptimized={media.isPlaceholder}
                      />
                    </NextLink>

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {paper.featured ? (
                              <span className={tokens.overrides["project-featured-badge"]}>
                                <span className={tokens.overrides["availability-dot"]} />
                                Featured Study
                              </span>
                            ) : null}
                            <Badge>{paper.category}</Badge>
                          </div>
                          <span className={tokens.overrides["card-meta"]}>
                            {paper.readingTimeMinutes} min study
                          </span>
                        </div>

                        <NextLink
                          href={`/research/${paper.slug}`}
                          className={tokens.overrides["link-hover"]}
                        >
                          <Text as="h2" variant="title-md">
                            {paper.title}
                          </Text>
                        </NextLink>

                        {paper.subtitle ? (
                          <Text variant="body-sm" tone="muted" className="text-pretty">
                            {paper.subtitle}
                          </Text>
                        ) : null}

                        <Text
                          variant="body-sm"
                          tone="muted"
                          className="line-clamp-3 text-pretty"
                        >
                          {paper.abstract}
                        </Text>
                      </div>

                      <div className="mt-auto flex flex-col gap-4">
                        {paper.keywords.length > 0 ? (
                          <ul role="list" className="flex flex-wrap gap-1.5">
                            {paper.keywords.slice(0, 4).map((kw) => (
                              <li key={kw}>
                                <span className={tokens.overrides["badge-code"]}>
                                  #{kw}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        <div
                          className={cn(
                            "flex flex-wrap items-center justify-between gap-3 pt-4",
                            tokens.overrides["hairline-top"],
                          )}
                        >
                          <span className={tokens.overrides["card-meta"]}>
                            {paper.authors[0]} · {formatEditorialDate(paper.publishedAt)}
                          </span>

                          <div className="flex items-center gap-2">
                            {paper.pdfUrl ? (
                              <Button variant="secondary" size="small" asChild>
                                <a
                                  href={paper.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <Icon icon={DownloadIcon} />
                                  PDF
                                </a>
                              </Button>
                            ) : null}
                            <Button variant="primary" size="small" asChild>
                              <NextLink href={`/research/${paper.slug}`}>
                                Read paper
                                <Icon icon={ArrowRightIcon} />
                              </NextLink>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
