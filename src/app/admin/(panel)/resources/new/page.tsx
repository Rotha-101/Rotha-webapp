import type { Metadata } from "next";

import { LearningResourceForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createLearningResource } from "../../../_actions/resources";

export const metadata: Metadata = { title: "New Learning Resource" };

export default async function NewResourcePage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/resources/new");
  if (!allowed) return <AccessDenied />;

  const media = await listMedia();

  return (
    <>
      <PageHeader
        title="New Learning Resource"
        back={{ href: "/admin/resources", label: "Resources" }}
      />
      <LearningResourceForm action={createLearningResource} media={media} />
    </>
  );
}
