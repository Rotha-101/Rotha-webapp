import type { Metadata } from "next";

import { ProjectForm } from "@/components/admin/forms/project-form";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createProject } from "../../../_actions/projects";

export const metadata: Metadata = { title: "New project" };

export default async function NewProjectPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/projects/new");
  if (!allowed) return <AccessDenied />;
  const media = await listMedia();
  return (
    <>
      <PageHeader title="New project" back={{ href: "/admin/projects", label: "Projects" }} />
      <ProjectForm action={createProject} media={media} />
    </>
  );
}
