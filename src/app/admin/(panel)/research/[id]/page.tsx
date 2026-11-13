import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ResearchPaperForm } from "@/components/admin/forms/research-form";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getResearchPaperById } from "@/lib/cms/admin-queries";

import { deleteResearchPaper, updateResearchPaper } from "../../../_actions/research";

export const metadata: Metadata = { title: "Edit Research Publication" };

export default async function EditResearchPaperPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/research/${id}`);
  if (!allowed) return <AccessDenied />;

  const paper = await getResearchPaperById(id);
  if (!paper) notFound();

  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${paper.title}`}
        description={`${paper.category} · ${paper.status.toUpperCase()}`}
        back={{ href: "/admin/research", label: "Research Publications" }}
        actions={
          <Button variant="secondary" asChild>
            <a href={`/research/${paper.slug}`} target="_blank" rel="noopener noreferrer">
              View live paper ↗
            </a>
          </Button>
        }
      />

      <ResearchPaperForm action={updateResearchPaper} paper={paper} />

      {mayDelete ? (
        <Panel title="Delete Publication" id="delete-paper" description="Remove this paper from the database. This action cannot be undone.">
          <ConfirmAction
            action={deleteResearchPaper}
            fields={{ id: paper.id }}
            triggerLabel="Delete paper"
            title={`Delete "${paper.title}"?`}
            body="Are you sure you want to permanently delete this research paper? This action cannot be undone."
            confirmLabel="Delete publication"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
