import { PencilIcon, PlusIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ListRow } from "@/components/admin/list-row";
import { MediaThumb } from "@/components/admin/media-thumb";
import { AccessDenied, EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { SectionHeaderPanel } from "@/components/admin/section-header-panel";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getSettings, listMedia, listTechGroups, listTechItems } from "@/lib/cms/admin-queries";

import { deleteTechGroup, deleteTechItem } from "../../_actions/content";

export const metadata: Metadata = { title: "Tech stack" };

export default async function TechPage() {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/tech");
  if (!allowed) return <AccessDenied />;
  const [groups, items, media, settings] = await Promise.all([listTechGroups(), listTechItems(), listMedia(), getSettings()]);
  const mediaById = new Map(media.map((m) => [m.id, m]));
  const canDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Tech stack"
        description="Groups of tools in the Stack section. With an odd number of groups the first card spans the full width."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/tech/groups/new">
              <Icon icon={PlusIcon} />
              New group
            </NextLink>
          </Button>
        }
      />

      {groups.length ? null : <EmptyState>No groups yet.</EmptyState>}

      {groups.map((group, groupIndex) => {
        const groupItems = items.filter((item) => item.groupId === group.id);
        return (
          <Panel key={group.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <Text as="h2" variant="title-md">
                  {group.title}
                </Text>
                <Text variant="body-sm">{group.descriptor}</Text>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ReorderButtons
                  entity="techGroups"
                  id={group.id}
                  label={`group ${group.title}`}
                  isFirst={groupIndex === 0}
                  isLast={groupIndex === groups.length - 1}
                />
                <Button variant="secondary" asChild>
                  <NextLink href={`/admin/tech/groups/${group.id}`} aria-label={`Edit group ${group.title}`}>
                    <Icon icon={PencilIcon} />
                    Edit
                  </NextLink>
                </Button>
                {canDelete ? (
                  <ConfirmAction
                    action={deleteTechGroup}
                    fields={{ id: group.id }}
                    triggerLabel="Delete"
                    triggerAriaLabel={`Delete group ${group.title}`}
                    triggerVariant="secondary"
                    title={`Delete the ${group.title} group?`}
                    body={`Its ${groupItems.length} technolog${groupItems.length === 1 ? "y is" : "ies are"} deleted with it. Their logos stay in the media library.`}
                    confirmLabel="Delete group"
                    pendingLabel="Deleting…"
                  />
                ) : null}
              </div>
            </div>
            <ul role="list" className="flex flex-col">
              {groupItems.map((item, index) => {
                const logo = mediaById.get(item.logoMediaId);
                return (
                  <ListRow
                    key={item.id}
                    href={`/admin/tech/items/${item.id}`}
                    title={item.name}
                    meta={item.href}
                    thumb={logo ? <MediaThumb url={logo.url} width={logo.width} height={logo.height} sizes="80px" className="size-12" /> : null}
                    actions={
                      <>
                        <ReorderButtons
                          entity="techItems"
                          id={item.id}
                          label={item.name}
                          isFirst={index === 0}
                          isLast={index === groupItems.length - 1}
                        />
                        {canDelete ? (
                          <ConfirmAction
                            action={deleteTechItem}
                            fields={{ id: item.id }}
                            triggerLabel="Delete"
                            triggerAriaLabel={`Delete ${item.name}`}
                            triggerVariant="secondary"
                            title={`Delete ${item.name}?`}
                            body="It disappears from the Stack section immediately."
                            confirmLabel="Delete technology"
                            pendingLabel="Deleting…"
                          />
                        ) : null}
                      </>
                    }
                  />
                );
              })}
            </ul>
            <div>
              <Button variant="secondary" asChild>
                <NextLink href={`/admin/tech/items/new?group=${group.id}`}>
                  <Icon icon={PlusIcon} />
                  Add to {group.title}
                </NextLink>
              </Button>
            </div>
          </Panel>
        );
      })}

      <SectionHeaderPanel section="stack" header={settings.sectionHeaders.stack} publicLabel="Stack" />
    </>
  );
}
