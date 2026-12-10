import { ArrowRightIcon, DownloadIcon, SearchIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { listResearchPapers } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Research Papers & Academic Studies | Chea Rotha",
  description:
    "Peer-reviewed engineering investigations, battery energy storage telemetry benchmarks, and applied macroeconomic time-series research by Chea Rotha.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

export default async function ResearchHubPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeCategory = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const allPapers = await listResearchPapers({ status: "published" });

  let papers = allPapers;
  if (activeCategory) {
    papers = papers.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));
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

  const featured = papers.find((p) => p.featured) || papers[0];
  const rest = papers.filter((p) => p.id !== featured?.id);

  const CATEGORIES = [
    { label: "All Publications", slug: "" },
    { label: "Energy Storage & BESS", slug: "storage" },
    { label: "Time Series & Econometrics", slug: "econometrics" },
    { label: "Applied Machine Learning", slug: "machine learning" },
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-12">
        {/* Hub Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>SCIENTIFIC RESEARCH</span>
            <span className={tokens.overrides["card-meta"]}>Peer-Reviewed & Technical Studies</span>
          </div>
          <Text as="h1" variant="display-sm">
            Research Publications & Engineering Studies
          </Text>
          <Text variant="body-md" className={tokens.overrides["text-muted"]}>
            Original investigations into high-frequency battery energy storage telemetry, dynamic degradation physics, econometric forecasting architectures, and geospatial machine learning.
          </Text>
        </div>

        {/* Categories Bar & Search Filter */}
        <div className={cn("flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4", tokens.overrides["hairline-bottom"])}>
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <NextLink
                key={cat.slug}
                href={cat.slug ? `/research?category=${cat.slug}` : "/research"}
                className={cn(
                  tokens.overrides["tag-pill"],
                  activeCategory === cat.slug ? tokens.overrides["thumb-selected"] : tokens.overrides["button-secondary-hover"],
                )}
              >
                {cat.label}
              </NextLink>
            ))}
          </div>

          {/* Quick Search */}
          <form method="GET" className="flex items-center gap-2 max-w-xs w-full">
            <div className="relative flex-1">
              <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5", tokens.overrides["card-meta"])}>
                <Icon icon={SearchIcon} />
              </span>
              <input
                type="search"
                name="search"
                defaultValue={search}
                placeholder="Search research..."
                className={cn(tokens.overrides["input"], "pl-8 text-xs h-8")}
              />
            </div>
            <Button variant="secondary" type="submit">
              Filter
            </Button>
          </form>
        </div>

        {/* Featured Research Paper */}
        {featured ? (
          <article className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-6 p-8 border-2")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={tokens.overrides["badge-success"]}>FEATURED INVESTIGATION</span>
                <span className={tokens.overrides["badge-code"]}>{featured.category}</span>
              </div>
              <span className={tokens.overrides["card-meta"]}>
                Published {formatAuditTimestamp(featured.publishedAt)} · {featured.readingTimeMinutes} min study
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <NextLink href={`/research/${featured.slug}`}>
                <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["link-hover"])}>
                  {featured.title}
                </h2>
              </NextLink>
              {featured.subtitle ? (
                <p className={cn(tokens.typography["body-md"], tokens.overrides["count-strong"], "text-neutral-700 dark:text-neutral-300")}>
                  {featured.subtitle}
                </p>
              ) : null}
              <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"], "pt-2 leading-relaxed")}>
                {featured.abstract}
              </p>
            </div>

            {/* Author Affiliations & DOI */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex flex-col gap-1 text-xs text-neutral-500">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={tokens.overrides["count-strong"]}>Authors: {featured.authors.join(", ")}</span>
                  <span>·</span>
                  <span>{featured.publicationVenue || "ITC Technical Report Series"}</span>
                </div>
                <div>Affiliations: {featured.affiliations.join(" · ")}</div>
              </div>

              <div className="flex items-center gap-3">
                {featured.pdfUrl ? (
                  <Button variant="secondary" asChild>
                    <a href={featured.pdfUrl} target="_blank" rel="noopener noreferrer">
                      <Icon icon={DownloadIcon} />
                      PDF Paper
                    </a>
                  </Button>
                ) : null}

                <Button variant="primary" asChild>
                  <NextLink href={`/research/${featured.slug}`}>
                    Read Study
                    <Icon icon={ArrowRightIcon} />
                  </NextLink>
                </Button>
              </div>
            </div>
          </article>
        ) : null}

        {/* Grid of Remaining Research Papers */}
        {rest.length ? (
          <div className="flex flex-col gap-8">
            <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["text-ink"])}>
              Additional Research Publications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {rest.map((paper) => (
                <article
                  key={paper.id}
                  className={cn(tokens.overrides["admin-panel"], "flex flex-col justify-between gap-6 p-7 border hover:border-neutral-900 dark:hover:border-white transition-all")}
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs text-neutral-500">
                      <span className={tokens.overrides["badge-code"]}>{paper.category}</span>
                      <span>{paper.readingTimeMinutes} min read</span>
                    </div>

                    <NextLink href={`/research/${paper.slug}`}>
                      <h3 className={cn(tokens.typography["title-md"], tokens.overrides["link-hover"])}>
                        {paper.title}
                      </h3>
                    </NextLink>

                    {paper.subtitle ? (
                      <p className={cn(tokens.typography["body-sm"], tokens.overrides["count-strong"], "text-neutral-700 dark:text-neutral-300")}>
                        {paper.subtitle}
                      </p>
                    ) : null}

                    <p className={cn(tokens.typography["body-sm"], tokens.overrides["text-muted"], "line-clamp-4 leading-relaxed")}>
                      {paper.abstract}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <div className="flex flex-wrap gap-1.5">
                      {paper.keywords.slice(0, 4).map((kw) => (
                        <span key={kw} className={tokens.overrides["badge-code"]}>
                          #{kw}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-neutral-500">
                      <span>By {paper.authors[0]}</span>
                      <Button variant="text-link" asChild>
                        <NextLink href={`/research/${paper.slug}`}>
                          Read Paper
                          <Icon icon={ArrowRightIcon} />
                        </NextLink>
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
