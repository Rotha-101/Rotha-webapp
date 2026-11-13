import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ActionButton } from "@/components/admin/action-button";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ProjectForm } from "@/components/admin/forms/project-form";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { ProjectCard } from "@/components/data-display/project-card";
import { Text } from "@/components/primitives/text";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getProject, listMedia } from "@/lib/cms/admin-queries";
import { toImageAsset } from "@/lib/cms/mappers";

import { deleteProject, setFeaturedProject, updateProject } from "../../../_actions/projects";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/projects/${id}`);
  if (!allowed) return <AccessDenied />;
  const [project, media] = await Promise.all([getProject(id), listMedia()]);
  if (!project) notFound();
  const shot = media.find((m) => m.id === project.screenshotMediaId);

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={project.name}
        description={project.featured ? "This is the featured project — it shows full-width at the top of the Work section." : undefined}
        back={{ href: "/admin/projects", label: "Projects" }}
        actions={
          !project.featured ? (
            <ActionButton action={setFeaturedProject} fields={{ id: project.id }} pendingLabel="Featuring…">
              Make featured
            </ActionButton>
          ) : null
        }
      />

      <ProjectForm action={updateProject} project={project} media={media} />

      {shot ? (
        <Panel title="Preview" id="preview" description="The saved version, exactly as the public card renders it.">
          <div className="max-w-xl">
            <ProjectCard
              project={{
                ...project,
                href: project.href as `https://${string}`,
                screenshot: { src: toImageAsset(shot), alt: project.screenshotAlt },
              }}
              sizes="576px"
            />
          </div>
        </Panel>
      ) : null}

      {can(user.role, "content:delete") ? (
        <Panel title="Delete project" id="delete">
          {project.featured ? (
            <Text variant="body-sm">The featured project cannot be deleted. Feature another project first.</Text>
          ) : (
            <div>
              <ConfirmAction
                action={deleteProject}
                fields={{ id: project.id }}
                triggerLabel="Delete project"
                title={`Delete ${project.name}?`}
                body="The project disappears from the Work section immediately. Its screenshot stays in the media library."
                confirmLabel="Delete project"
                pendingLabel="Deleting…"
              />
            </div>
          )}
        </Panel>
      ) : null}
    </>
  );
}
