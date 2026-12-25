import type { Metadata } from "next";

import { TutorialForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createTutorial } from "../../../_actions/tutorials";

export const metadata: Metadata = { title: "New Tutorial" };

export default async function NewTutorialPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/tutorials/new");
  if (!allowed) return <AccessDenied />;

  const media = await listMedia();

  return (
    <>
      <PageHeader title="New Tutorial" back={{ href: "/admin/tutorials", label: "Tutorials" }} />
      <TutorialForm action={createTutorial} media={media} />
    </>
  );
}
