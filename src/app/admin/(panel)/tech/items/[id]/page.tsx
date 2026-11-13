import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DeletePanel } from "@/components/admin/delete-panel";
import { TechItemForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { TechItem } from "@/components/data-display/tech-item";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getTechItem, listMedia, listTechGroups } from "@/lib/cms/admin-queries";
import { toImageAsset } from "@/lib/cms/mappers";

import { deleteTechItem, updateTechItem } from "../../../../_actions/content";

export const metadata: Metadata = { title: "Edit technology" };

export default async function EditTechItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/tech/items/${id}`);
  if (!allowed) return <AccessDenied />;
  const [item, groups, media] = await Promise.all([getTechItem(id), listTechGroups(), listMedia()]);
  if (!item) notFound();
  const logo = media.find((m) => m.id === item.logoMediaId);
  return (
    <>
      <PageHeader title={item.name} back={{ href: "/admin/tech", label: "Tech stack" }} />
      <TechItemForm action={updateTechItem} item={item} groups={groups} media={media} />
      {logo ? (
        <Panel title="Preview" id="preview" description="The saved version at its real size.">
          <ul role="list" className="flex">
            <TechItem item={{ name: item.name, href: item.href as `https://${string}`, logo: toImageAsset(logo) }} />
          </ul>
        </Panel>
      ) : null}
      {can(user.role, "content:delete") ? (
        <DeletePanel
          action={deleteTechItem}
          id={item.id}
          noun="technology"
          name={item.name}
          body="It disappears from the Stack section immediately."
        />
      ) : null}
    </>
  );
}
