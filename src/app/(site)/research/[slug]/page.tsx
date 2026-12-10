import { ArrowLeftIcon, DownloadIcon, FileIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NextLink from "next/link";

import { CodeBlock } from "@/components/primitives/code-block";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { CopyButton } from "@/components/islands/copy-button";
import * as tokens from "@/design/tokens";
import { getResearchPaperBySlug, listResearchPapers } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = await getResearchPaperBySlug(slug);
  if (!paper) return { title: "Research Paper Not Found" };

  return {
    title: `${paper.title} | Research Publications — Chea Rotha`,
    description: paper.abstract,
    openGraph: {
      title: paper.title,
      description: paper.abstract,
      type: "article",
      authors: paper.authors,
      publishedTime: paper.publishedAt ? new Date(paper.publishedAt).toISOString() : undefined,
    },
  };
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const paper = await getResearchPaperBySlug(slug);
  if (!paper) notFound();

  const allPapers = await listResearchPapers({ status: "published", limit: 3 });
  const related = allPapers.filter((p) => p.id !== paper.id).slice(0, 2);

  // Parse markdown code blocks, equations, and paragraphs
  const renderContent = (content: string) => {
    const parts = content.split(/(```[a-z]*\n[\s\S]*?\n```)/g);
    return parts.map((part, index) => {
      const codeMatch = part.match(/```([a-z]*)\n([\s\S]*?)\n```/);
      if (codeMatch) {
        const lang = codeMatch[1] || "python";
        const code = codeMatch[2];
        return <CodeBlock key={index} code={code} language={lang} />;
      }

      // Render regular markdown text and headings
      const lines = part.split("\n\n");
      return (
        <div key={index} className="flex flex-col gap-5">
          {lines.map((line, lIdx) => {
            const trimmed = line.trim();
            if (!trimmed) return null;

            if (trimmed.startsWith("# ")) {
              return (
                <Text key={lIdx} as="h1" variant="display-sm" className="mt-8 mb-2">
                  {trimmed.replace("# ", "")}
                </Text>
              );
            }
            if (trimmed.startsWith("## ")) {
              return (
                <div key={lIdx} className={cn("mt-6 mb-2 pb-2", tokens.overrides["hairline-bottom"])}>
                  <Text as="h2" variant="title-lg">
                    {trimmed.replace("## ", "")}
                  </Text>
                </div>
              );
            }
            if (trimmed.startsWith("### ")) {
              return (
                <Text key={lIdx} as="h3" variant="title-md" className="mt-4 mb-1">
                  {trimmed.replace("### ", "")}
                </Text>
              );
            }

            // Math equation block: $$ ... $$
            if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
              const formula = trimmed.slice(2, -2).trim();
              return (
                <div
                  key={lIdx}
                  className={cn(tokens.overrides["output-box"], "my-4 text-center font-mono text-sm sm:text-base py-4 overflow-x-auto")}
                >
                  {formula}
                </div>
              );
            }

            // Table rendering (simple markdown table)
            if (trimmed.includes("|") && trimmed.includes("\n")) {
              const tableRows = trimmed.split("\n").filter((r) => !r.includes("---"));
              return (
                <div key={lIdx} className="overflow-x-auto my-4">
                  <table className="w-full text-left text-sm border-collapse">
                    <tbody>
                      {tableRows.map((r, rIdx) => {
                        const cells = r.split("|").filter((c) => c.trim().length > 0);
                        const isHeader = rIdx === 0;
                        return (
                          <tr key={rIdx} className={cn(tokens.overrides["hairline-bottom"], isHeader && tokens.overrides["count-strong"])}>
                            {cells.map((cell, cIdx) => (
                              <td key={cIdx} className="py-2.5 px-3">
                                {cell.trim()}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            }

            return (
              <p
                key={lIdx}
                className={cn(tokens.typography["body-md"], "leading-relaxed text-neutral-800 dark:text-neutral-200")}
              >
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
      <Container className="py-12 sm:py-16 max-w-5xl 2xl:max-w-6xl flex flex-col gap-10">
        {/* Navigation Breadcrumb */}
        <NextLink
          href="/research"
          className={cn(
            "inline-flex items-center gap-2 self-start",
            tokens.overrides["card-meta"],
            tokens.overrides["link-hover"],
          )}
        >
          <Icon icon={ArrowLeftIcon} />
          Back to Research Publications
        </NextLink>

        {/* Paper Publication Header */}
        <header className={cn("flex flex-col gap-6 pb-8", tokens.overrides["hairline-bottom"])}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={tokens.overrides["badge-code"]}>
              {paper.category}
            </span>
            <span className={tokens.overrides["card-meta"]}>
              Published {formatAuditTimestamp(paper.publishedAt)}
            </span>
            <span className={tokens.overrides["card-meta"]}>·</span>
            <span className={tokens.overrides["card-meta"]}>
              {paper.readingTimeMinutes} min study
            </span>
            {paper.doi ? (
              <span className={tokens.overrides["badge-code"]}>
                DOI: {paper.doi}
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Text as="h1" variant="display-sm">
              {paper.title}
            </Text>
            {paper.subtitle ? (
              <p className={cn(tokens.typography["title-md"], tokens.overrides["text-muted"])}>
                {paper.subtitle}
              </p>
            ) : null}
          </div>

          {/* Authors & Institutional Affiliations */}
          <div className="flex flex-col gap-2 pt-2">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className={tokens.overrides["card-meta"]}>Authors:</span>
              {paper.authors.map((author, aIdx) => (
                <span key={author} className={tokens.overrides["count-strong"]}>
                  {author}{aIdx < paper.authors.length - 1 ? "," : ""}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
              <span className={tokens.overrides["card-meta"]}>Affiliations:</span>
              <span>{paper.affiliations.join(" · ")}</span>
            </div>
            {paper.publicationVenue ? (
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <span className={tokens.overrides["card-meta"]}>Venue:</span>
                <span>{paper.publicationVenue}</span>
              </div>
            ) : null}
          </div>

          {/* Action Row: Download PDF & Citation Copy */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {paper.pdfUrl ? (
              <Button variant="primary" asChild>
                <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer">
                  <Icon icon={DownloadIcon} />
                  Download Full PDF
                </a>
              </Button>
            ) : null}

            {paper.citationBibtex ? (
              <CopyButton
                value={paper.citationBibtex}
                label="Copy BibTeX Citation"
                copiedLabel="Citation Copied ✓"
              />
            ) : null}
          </div>
        </header>

        {/* Abstract Box (Academic Paper Standard) */}
        <section aria-label="Abstract" className={cn(tokens.overrides["admin-panel"], "p-6 sm:p-8 flex flex-col gap-3 border-2")}>
          <div className="flex items-center gap-2">
            <Icon icon={FileIcon} />
            <h2 className={cn(tokens.typography["title-md"], tokens.overrides["count-strong"])}>
              ABSTRACT
            </h2>
          </div>
          <p className={cn(tokens.typography["body-md"], "leading-relaxed text-neutral-800 dark:text-neutral-200")}>
            {paper.abstract}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <span className={tokens.overrides["card-meta"]}>Keywords:</span>
            {paper.keywords.map((kw) => (
              <span key={kw} className={tokens.overrides["tag-pill"]}>
                {kw}
              </span>
            ))}
          </div>
        </section>

        {/* Paper Body */}
        <article className="flex flex-col gap-6 py-2">
          {renderContent(paper.content)}
        </article>

        {/* Citation Box */}
        {paper.citationBibtex ? (
          <section aria-label="Citation" className={cn(tokens.overrides["admin-panel"], "p-6 flex flex-col gap-3")}>
            <div className="flex items-center justify-between">
              <span className={tokens.overrides["card-meta"]}>CITE THIS PAPER (BIBTEX)</span>
              <CopyButton
                value={paper.citationBibtex}
                label="Copy"
                copiedLabel="Copied ✓"
              />
            </div>
            <pre className={cn(tokens.overrides["code-pre"], "rounded-lg")}>
              <code>{paper.citationBibtex}</code>
            </pre>
          </section>
        ) : null}

        {/* Lead Researcher Bio */}
        <div className={cn(tokens.overrides["admin-panel"], "p-6 sm:p-8 flex items-start gap-4")}>
          <div className="size-12 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-bold text-sm shrink-0">
            CR
          </div>
          <div className="flex flex-col gap-1">
            <h3 className={cn(tokens.typography["title-md"], tokens.overrides["count-strong"])}>
              Chea Rotha
            </h3>
            <p className={tokens.overrides["card-meta"]}>
              Lead Investigator · B.Eng. Applied Mathematics and Statistics, Institute of Technology of Cambodia (ITC)
            </p>
            <p className={cn(tokens.typography["body-sm"], tokens.overrides["text-muted"], "pt-2 leading-relaxed")}>
              Specialized in battery energy storage telemetry analytics, non-linear degradation physics, and hybrid macroeconomic econometric forecasting in Phnom Penh, Cambodia.
            </p>
          </div>
        </div>

        {/* Related Papers */}
        {related.length ? (
          <div className={cn("flex flex-col gap-6 pt-8", tokens.overrides["hairline-top"])}>
            <Text as="h3" variant="title-md">
              Related Research Studies
            </Text>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <NextLink
                  key={rel.id}
                  href={`/research/${rel.slug}`}
                  className={cn(tokens.overrides["admin-panel"], tokens.overrides["button-secondary-hover"], "p-6 flex flex-col gap-3")}
                >
                  <span className={tokens.overrides["badge-code"]}>{rel.category}</span>
                  <h4 className={cn(tokens.typography["body-md"], tokens.overrides["count-strong"])}>
                    {rel.title}
                  </h4>
                  <p className={cn(tokens.typography["body-sm"], tokens.overrides["text-muted"], "line-clamp-2")}>
                    {rel.abstract}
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
