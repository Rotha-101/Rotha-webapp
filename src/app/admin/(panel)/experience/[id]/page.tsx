import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DeletePanel } from "@/components/admin/delete-panel";
import { Flash } from "@/components/admin/flash";
import { RoleForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { ExperienceCard } from "@/components/data-display/experience-card";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getRole, listMedia } from "@/lib/cms/admin-queries";
import { toImageAsset } from "@/lib/cms/mappers";
import type { IsoMonth, IsoMonthOrPresent } from "@/lib/duration";

import { deleteRole, updateRole } from "../../../_actions/content";

export const metadata: Metadata = { title: "Edit role" };

export default async function EditRolePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/experience/${id}`);
  if (!allowed) return <AccessDenied />;
  const [role, media] = await Promise.all([getRole(id), listMedia()]);
  if (!role) notFound();
  const logo = media.find((m) => m.id === role.logoMediaId);

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader title={`${role.position} · ${role.company}`} back={{ href: "/admin/experience", label: "Experience" }} />
      <RoleForm action={updateRole} role={role} media={media} />
      {logo ? (
        <Panel title="Preview" id="preview" description="The saved version, as the public card renders it.">
          <ul role="list">
            <ExperienceCard
              role={{
                id: role.id,
                company: role.company,
                position: role.position,
                logo: toImageAsset(logo),
                startISO: role.startMonth as IsoMonth,
                endISO: role.endMonth as IsoMonthOrPresent,
                bullets: role.bullets,
              }}
            />
          </ul>
        </Panel>
      ) : null}
      {can(user.role, "content:delete") ? (
        <DeletePanel
          action={deleteRole}
          id={role.id}
          noun="role"
          name={`the ${role.company} role`}
          body="It disappears from the Experience section immediately."
        />
      ) : null}
    </>
  );
}
