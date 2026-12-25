import { PlusIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { MediaThumb } from "@/components/admin/media-thumb";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { SectionHeaderPanel } from "@/components/admin/section-header-panel";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getSettings, listMedia, listRoles } from "@/lib/cms/admin-queries";
import { formatMonth, type IsoMonth } from "@/lib/duration";

import { deleteRole } from "../../_actions/content";

export const metadata: Metadata = { title: "Experience" };

const range = (start: string, end: string) =>
  `${formatMonth(start as IsoMonth)} – ${end === "present" ? "Present" : formatMonth(end as IsoMonth)}`;

export default async function ExperiencePage() {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/experience");
  if (!allowed) return <AccessDenied />;
  const [roles, media, settings] = await Promise.all([listRoles(), listMedia(), getSettings()]);
  const mediaById = new Map(media.map((m) => [m.id, m]));
  const canDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Experience"
        description="Roles in the Experience section, top to bottom. Durations are calculated from the dates."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/experience/new">
              <Icon icon={PlusIcon} />
              New role
            </NextLink>
          </Button>
        }
      />
      {roles.length ? (
        <ListPanel label="Roles">
          {roles.map((r, index) => {
            const logo = mediaById.get(r.logoMediaId);
            return (
              <ListRow
                key={r.id}
                href={`/admin/experience/${r.id}`}
                title={`${r.position} · ${r.company}`}
                meta={range(r.startMonth, r.endMonth)}
                thumb={logo ? <MediaThumb url={logo.url} width={logo.width} height={logo.height} sizes="80px" /> : null}
                actions={
                  <>
                    <ReorderButtons entity="experience" id={r.id} label={r.company} isFirst={index === 0} isLast={index === roles.length - 1} />
                    {canDelete ? (
                      <ConfirmAction
                        action={deleteRole}
                        fields={{ id: r.id }}
                        triggerLabel="Delete"
                        triggerAriaLabel={`Delete ${r.company}`}
                        triggerVariant="secondary"
                        title={`Delete the ${r.company} role?`}
                        body="It disappears from the Experience section immediately."
                        confirmLabel="Delete role"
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
        <EmptyState>No roles yet.</EmptyState>
      )}
      <SectionHeaderPanel section="experience" header={settings.sectionHeaders.experience} publicLabel="Experience" />
    </>
  );
}
