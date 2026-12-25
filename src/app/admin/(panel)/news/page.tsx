import { PlusIcon, SearchIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { requirePagePermission } from "@/lib/auth/dal";
import { listTechNews } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Technology News" };

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function AdminNewsPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("content:write", "/admin/news");
  if (!allowed) return <AccessDenied />;

  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const allNews = await listTechNews();
  const news = search
    ? allNews.filter(
        (n) =>
          n.title.toLowerCase().includes(search) ||
          n.summary.toLowerCase().includes(search) ||
          n.category.toLowerCase().includes(search),
      )
    : allNews;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Technology News & Insights"
        description="Curated breakthroughs, research summaries, and engineering developments across AI, ML, Data Science, and BESS."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/news/new">
              <Icon icon={PlusIcon} />
              New news item
            </NextLink>
          </Button>
        }
      />

      <section aria-label="News search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search news by title or topic..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/news">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {news.length ? (
        <ListPanel label="Tech News">
          {news.map((n) => (
            <ListRow
              key={n.id}
              href={`/admin/news/${n.id}`}
              title={n.title}
              meta={
                <span className="flex flex-wrap items-center gap-2">
                  <span>{n.category}</span>
                  <span>·</span>
                  <span>{formatAuditTimestamp(n.publishedAt)}</span>
                  {n.sourceName ? (
                    <>
                      <span>·</span>
                      <span>Source: {n.sourceName}</span>
                    </>
                  ) : null}
                </span>
              }
              badges={
                <span
                  className={
                    n.status === "published"
                      ? tokens.overrides["badge-success"]
                      : tokens.overrides["badge-warning"]
                  }
                >
                  {n.status}
                </span>
              }
              actions={
                <div className="flex items-center gap-2">
                  <Button variant="secondary" asChild>
                    <NextLink href={`/admin/news/${n.id}`}>Edit</NextLink>
                  </Button>
                  <Button variant="secondary" asChild>
                    <NextLink href={`/news/${n.slug}`} target="_blank" rel="noopener noreferrer">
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
          {search ? `No news items match "${search}".` : "No news published yet."}
        </EmptyState>
      )}
    </>
  );
}

