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
import { listCourses } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Short Courses & Curriculum" };

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function AdminCoursesPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("content:write", "/admin/courses");
  if (!allowed) return <AccessDenied />;

  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const allCourses = await listCourses();
  const courses = search
    ? allCourses.filter(
        (c) =>
          c.title.toLowerCase().includes(search) ||
          c.description.toLowerCase().includes(search) ||
          c.category.toLowerCase().includes(search),
      )
    : allCourses;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Short Courses & Mini LMS"
        description="Structured educational courses with learning objectives, lesson videos/readings, exercises, and enrollment tracking."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/courses/new">
              <Icon icon={PlusIcon} />
              New course
            </NextLink>
          </Button>
        }
      />

      <section aria-label="Course search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search courses by title, topic, or level..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/courses">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {courses.length ? (
        <ListPanel label="Courses">
          {courses.map((c) => (
            <ListRow
              key={c.id}
              href={`/courses/${c.slug}`}
              title={c.title}
              meta={
                <span className="flex flex-wrap items-center gap-2">
                  <span>{c.category}</span>
                  <span>·</span>
                  <span className="capitalize">{c.difficulty}</span>
                  <span>·</span>
                  <span>{c.estimatedDuration}</span>
                  <span>·</span>
                  <span>Instructor: {c.instructorName}</span>
                </span>
              }
              badges={
                <div className="flex items-center gap-1.5">
                  <span className={tokens.overrides["badge-success"]}>
                    {c.status}
                  </span>
                  {c.featured ? <Badge>Featured</Badge> : null}
                </div>
              }
              actions={
                <Button variant="secondary" asChild>
                  <NextLink href={`/courses/${c.slug}`} target="_blank">
                    Open course
                  </NextLink>
                </Button>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>
          {search ? `No courses match "${search}".` : "No courses published yet."}
        </EmptyState>
      )}
    </>
  );
}

