import { FileIcon, PlusIcon, SearchIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { requirePagePermission } from "@/lib/auth/dal";
import { listResearchPapers } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Research & Publications — Admin" };

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function AdminResearchPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("content:write", "/admin/research");
  if (!allowed) return <AccessDenied />;

  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const allPapers = await listResearchPapers();
  const papers = search
    ? allPapers.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.category.toLowerCase().includes(search) ||
          p.abstract.toLowerCase().includes(search) ||
          p.keywords.some((k) => k.toLowerCase().includes(search)),
      )
    : allPapers;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Research & Academic Publications"
        description="Manage peer-reviewed whitepapers, technical investigations, mathematical formulations, and engineering reports."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/research/new">
              <Icon icon={PlusIcon} />
              New publication
            </NextLink>
          </Button>
        }
      />

      {/* Search Bar */}
      <section aria-label="Research search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search research papers by title, category, or keyword..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/research">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {papers.length ? (
        <ListPanel label="Research Publications">
          {papers.map((p) => (
            <ListRow
              key={p.id}
              href={`/research/${p.slug}`}
              title={p.title}
              meta={
                <span className="flex flex-wrap items-center gap-2">
                  <span>{p.category}</span>
                  <span>·</span>
                  <span>{p.authors.join(", ")}</span>
                  <span>·</span>
                  <span>{p.publicationVenue || "ITC Technical Series"}</span>
                  <span>·</span>
                  <span>Published {formatAuditTimestamp(p.publishedAt)}</span>
                  {p.doi ? (
                    <>
                      <span>·</span>
                      <span className={tokens.overrides["badge-code"]}>DOI: {p.doi}</span>
                    </>
                  ) : null}
                </span>
              }
              badges={
                <div className="flex items-center gap-1.5">
                  <span
                    className={
                      p.status === "published"
                        ? tokens.overrides["badge-success"]
                        : tokens.overrides["badge-warning"]
                    }
                  >
                    {p.status}
                  </span>
                  {p.featured ? <Badge>Featured</Badge> : null}
                  {p.pdfUrl ? (
                    <span className={tokens.overrides["badge-code"]}>
                      <Icon icon={FileIcon} />
                      PDF Available
                    </span>
                  ) : null}
                </div>
              }
              actions={
                <div className="flex items-center gap-2">
                  <Button variant="secondary" asChild>
                    <NextLink href={`/research/${p.slug}`} target="_blank" rel="noopener noreferrer">
                      View paper
                    </NextLink>
                  </Button>
                </div>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>
          {search ? `No research papers match "${search}".` : "No research papers published yet. Click '+ New publication' to create one."}
        </EmptyState>
      )}
    </>
  );
}

