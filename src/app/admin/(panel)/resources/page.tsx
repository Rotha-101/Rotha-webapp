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
import { listLearningResources } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Learning Resources" };

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function AdminResourcesPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("content:write", "/admin/resources");
  if (!allowed) return <AccessDenied />;

  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const allResources = await listLearningResources();
  const resources = search
    ? allResources.filter(
        (r) =>
          r.title.toLowerCase().includes(search) ||
          r.description.toLowerCase().includes(search) ||
          r.category.toLowerCase().includes(search),
      )
    : allResources;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Curated Learning Resources"
        description="Cheat sheets, public datasets, documentation links, and essential textbooks for machine learning engineers."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/resources/new">
              <Icon icon={PlusIcon} />
              New resource
            </NextLink>
          </Button>
        }
      />

      <section aria-label="Resource search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search resources by title, type, or topic..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/resources">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {resources.length ? (
        <ListPanel label="Resources">
          {resources.map((r) => (
            <ListRow
              key={r.id}
              href={`/admin/resources/${r.id}`}
              title={r.title}
              meta={
                <span className="flex flex-wrap items-center gap-2">
                  <span className="capitalize">{r.category}</span>
                  <span>·</span>
                  <span>{r.description}</span>
                </span>
              }
              badges={
                <span className={tokens.overrides["badge-code"]}>
                  {r.isFree ? "Free" : "Premium"}
                </span>
              }
              actions={
                <div className="flex items-center gap-2">
                  <Button variant="secondary" asChild>
                    <NextLink href={`/admin/resources/${r.id}`}>Edit</NextLink>
                  </Button>
                  <Button variant="secondary" asChild>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">
                      Visit
                    </a>
                  </Button>
                </div>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>
          {search ? `No resources match "${search}".` : "No learning resources listed yet."}
        </EmptyState>
      )}
    </>
  );
}

