import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { CapabilityForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getCapabilityById } from "@/lib/cms/admin-queries";

import { deleteCapability, updateCapability } from "../../../_actions/capabilities";

export const metadata: Metadata = { title: "Edit Service" };

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/services/${id}`);
  if (!allowed) return <AccessDenied />;

  const capability = await getCapabilityById(id);
  if (!capability) notFound();

  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${capability.title}`}
        back={{ href: "/admin/services", label: "Services" }}
      />
      <CapabilityForm action={updateCapability} capability={capability} />

      {mayDelete ? (
        <Panel title="Delete Service" id="delete-service">
          <ConfirmAction
            action={deleteCapability}
            fields={{ id: capability.id }}
            triggerLabel="Delete service"
            title={`Delete "${capability.title}"?`}
            body="This permanently removes the service card from the homepage."
            confirmLabel="Delete service"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
