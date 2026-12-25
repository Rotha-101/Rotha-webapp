import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { LearningResourceForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getLearningResourceById, listMedia } from "@/lib/cms/admin-queries";

import {
  deleteLearningResource,
  updateLearningResource,
} from "../../../_actions/resources";

export const metadata: Metadata = { title: "Edit Resource" };

export default async function EditResourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission(
    "content:write",
    `/admin/resources/${id}`,
  );
  if (!allowed) return <AccessDenied />;

  const [resource, media] = await Promise.all([
    getLearningResourceById(id),
    listMedia(),
  ]);
  if (!resource) notFound();

  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${resource.title}`}
        description={`Category: ${resource.category}`}
        back={{ href: "/admin/resources", label: "Resources" }}
        actions={
          <Button variant="secondary" asChild>
            <a href={resource.url} target="_blank" rel="noopener noreferrer">
              Visit URL ↗
            </a>
          </Button>
        }
      />

      <LearningResourceForm
        action={updateLearningResource}
        resource={resource}
        media={media}
      />

      {mayDelete ? (
        <Panel title="Delete Resource" id="delete-resource">
          <ConfirmAction
            action={deleteLearningResource}
            fields={{ id: resource.id }}
            triggerLabel="Delete resource"
            title={`Delete "${resource.title}"?`}
            body="This permanently removes this resource and cannot be undone."
            confirmLabel="Delete resource"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
