import { PlusIcon, SearchIcon } from "@primer/octicons-react";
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
import { listArticles } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Knowledge Hub - Articles" };

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function AdminArticlesPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("content:write", "/admin/articles");
  if (!allowed) return <AccessDenied />;

  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const allArticles = await listArticles();
  const articles = search
    ? allArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(search) ||
          a.summary.toLowerCase().includes(search) ||
          (a.categoryName && a.categoryName.toLowerCase().includes(search)),
      )
    : allArticles;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Knowledge Hub Articles"
        description="Technical articles, research whitepapers, and engineering guides with code blocks and reading metrics."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" asChild>
              <NextLink href="/admin/articles/categories">Categories</NextLink>
            </Button>
            <Button variant="primary" asChild>
              <NextLink href="/admin/articles/new">
                <Icon icon={PlusIcon} />
                New article
              </NextLink>
            </Button>
          </div>
        }
      />

      {/* Search Bar */}
      <section aria-label="Article search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search articles by title, topic, or category..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/articles">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {articles.length ? (
        <ListPanel label="Articles">
          {articles.map((a) => (
            <ListRow
              key={a.id}
              href={`/admin/articles/${a.id}`}
              title={a.title}
              meta={
                <span className="flex flex-wrap items-center gap-2">
                  <span>{a.categoryName || "General"}</span>
                  <span>·</span>
                  <span>{a.readingTimeMinutes} min read</span>
                  <span>·</span>
                  <span>Updated {formatAuditTimestamp(a.updatedAt)}</span>
                  <span>·</span>
                  <span>{a.viewCount} views</span>
                </span>
              }
              badges={
                <div className="flex items-center gap-1.5">
                  <span
                    className={
                      a.status === "published"
                        ? tokens.overrides["badge-success"]
                        : tokens.overrides["badge-warning"]
                    }
                  >
                    {a.status}
                  </span>
                  {a.featured ? <Badge>Featured</Badge> : null}
                </div>
              }
              actions={
                <div className="flex items-center gap-2">
                  <Button variant="secondary" asChild>
                    <NextLink href={`/admin/articles/${a.id}`}>Edit</NextLink>
                  </Button>
                  <Button variant="secondary" asChild>
                    <NextLink href={`/articles/${a.slug}`} target="_blank" rel="noopener noreferrer">
                      View
                    </NextLink>
                  </Button>
                </div>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>
          {search ? `No articles match "${search}".` : "No articles published yet. Click '+ New article' to create one."}
        </EmptyState>
      )}
    </>
  );
}

