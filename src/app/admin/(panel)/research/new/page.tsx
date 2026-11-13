import type { Metadata } from "next";

import { ResearchPaperForm } from "@/components/admin/forms/research-form";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";

import { createResearchPaper } from "../../../_actions/research";

export const metadata: Metadata = { title: "New Research Publication" };

export default async function NewResearchPaperPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/research/new");
  if (!allowed) return <AccessDenied />;

  return (
    <>
      <PageHeader
        title="New Research Publication"
        back={{ href: "/admin/research", label: "Research Publications" }}
      />
      <ResearchPaperForm action={createResearchPaper} />
    </>
  );
}

