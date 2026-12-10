import { PlusIcon, SearchIcon, StarIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { ActionButton } from "@/components/admin/action-button";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { MediaThumb } from "@/components/admin/media-thumb";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { SectionHeaderPanel } from "@/components/admin/section-header-panel";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getSettings, listMedia, listProjects } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

import { deleteProject, setFeaturedProject } from "../../_actions/projects";

export const metadata: Metadata = { title: "Projects" };

interface PageProps {
  searchParams?: Promise<{
    search?: string;
  }>;
}

export default async function ProjectsPage({ searchParams }: PageProps) {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/projects");
  if (!allowed) return <AccessDenied />;
  const resolvedParams = searchParams ? await searchParams : {};
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search.trim().toLowerCase() : "";

  const [allProjects, media, settings] = await Promise.all([listProjects(), listMedia(), getSettings()]);
  const mediaById = new Map(media.map((m) => [m.id, m]));
  const canDelete = can(user.role, "content:delete");

  const projects = search
    ? allProjects.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.domain.toLowerCase().includes(search) ||
          p.stack.some((s) => s.toLowerCase().includes(search)),
      )
    : allProjects;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Projects"
        description="The Work section. The featured project shows full-width first; the rest follow in this order."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/projects/new">
              <Icon icon={PlusIcon} />
              New project
            </NextLink>
          </Button>
        }
      />

      {/* Enterprise Filter & Search Bar */}
      <section aria-label="Project search" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search projects by name, domain, or technology..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>
          <Button variant="secondary" type="submit">
            Search
          </Button>
          {search ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/projects">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {projects.length ? (
        <ListPanel label="Projects">
          {projects.map((p, index) => {
            const shot = mediaById.get(p.screenshotMediaId);
            return (
              <ListRow
                key={p.id}
                href={`/admin/projects/${p.id}`}
                title={p.name}
                meta={
                  <span className="flex flex-wrap items-center gap-2">
                    <span>{p.domain}</span>
                    <span>·</span>
                    <span className="flex flex-wrap gap-1">
                      {p.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className={tokens.overrides["badge-code"]}>
                          {tech}
                        </span>
                      ))}
                      {p.stack.length > 3 ? (
                        <span className={tokens.overrides["field-hint"]}>
                          +{p.stack.length - 3} more
                        </span>
                      ) : null}
                    </span>
                  </span>
                }
                thumb={shot ? <MediaThumb url={shot.url} width={shot.width} height={shot.height} sizes="80px" /> : null}
                badges={p.featured ? <Badge>Featured</Badge> : null}
                actions={
                  <>
                    {!p.featured ? (
                      <ActionButton
                        action={setFeaturedProject}
                        fields={{ id: p.id }}
                        pendingLabel="Featuring…"
                        aria-label={`Make ${p.name} the featured project`}
                      >
                        <Icon icon={StarIcon} />
                        Make featured
                      </ActionButton>
                    ) : null}
                    <ReorderButtons
                      entity="projects"
                      id={p.id}
                      label={p.name}
                      isFirst={index === 0}
                      isLast={index === projects.length - 1}
                    />
                    {canDelete && !p.featured ? (
                      <ConfirmAction
                        action={deleteProject}
                        fields={{ id: p.id }}
                        triggerLabel="Delete"
                        triggerAriaLabel={`Delete ${p.name}`}
                        triggerVariant="secondary"
                        title={`Delete ${p.name}?`}
                        body="The project disappears from the Work section immediately. Its screenshot stays in the media library."
                        confirmLabel="Delete project"
                        pendingLabel="Deleting…"
                      />
                    ) : null}
                  </>
                }
              />
            );
          })}
        </ListPanel>
      ) : (
        <EmptyState>
          {search ? `No projects match "${search}".` : "No projects yet. The first one you create becomes the featured project."}
        </EmptyState>
      )}

      <SectionHeaderPanel section="work" header={settings.sectionHeaders.work} publicLabel="Work" />
    </>
  );
}
