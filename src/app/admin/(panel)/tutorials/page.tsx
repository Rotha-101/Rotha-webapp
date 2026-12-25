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
import { listTutorials } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Interactive Tutorials" };

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function AdminTutorialsPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("content:write", "/admin/tutorials");
  if (!allowed) return <AccessDenied />;

  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const allTutorials = await listTutorials();
  const tutorials = search
    ? allTutorials.filter(
        (t) =>
          t.title.toLowerCase().includes(search) ||
          t.description.toLowerCase().includes(search) ||
          t.category.toLowerCase().includes(search),
      )
    : allTutorials;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Interactive Tutorials (W3Schools Style)"
        description="Chapter-based interactive coding tutorials with live code snippets, output preview, and self-assessment quizzes."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/tutorials/new">
              <Icon icon={PlusIcon} />
              New tutorial
            </NextLink>
          </Button>
        }
      />

      <section aria-label="Tutorial search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search tutorials by title, language, or topic..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/tutorials">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {tutorials.length ? (
        <ListPanel label="Tutorials">
          {tutorials.map((t) => (
            <ListRow
              key={t.id}
              href={`/admin/tutorials/${t.id}`}
              title={t.title}
              meta={
                <span className="flex flex-wrap items-center gap-2">
                  <span>{t.category}</span>
                  <span>·</span>
                  <span className="capitalize">{t.difficulty}</span>
                  <span>·</span>
                  <span>{t.description}</span>
                </span>
              }
              badges={
                <span
                  className={
                    t.status === "published"
                      ? tokens.overrides["badge-success"]
                      : tokens.overrides["badge-warning"]
                  }
                >
                  {t.status}
                </span>
              }
              actions={
                <div className="flex items-center gap-2">
                  <Button variant="secondary" asChild>
                    <NextLink href={`/admin/tutorials/${t.id}`}>Edit</NextLink>
                  </Button>
                  <Button variant="secondary" asChild>
                    <NextLink href={`/tutorials/${t.slug}`} target="_blank" rel="noopener noreferrer">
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
          {search ? `No tutorials match "${search}".` : "No tutorials created yet."}
        </EmptyState>
      )}
    </>
  );
}

