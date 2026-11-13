import type { Metadata } from "next";

import { TechItemForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia, listTechGroups } from "@/lib/cms/admin-queries";

import { createTechItem } from "../../../../_actions/content";

export const metadata: Metadata = { title: "Add technology" };

export default async function NewTechItemPage({ searchParams }: { searchParams: Promise<{ group?: string }> }) {
  const { allowed } = await requirePagePermission("content:write", "/admin/tech/items/new");
  if (!allowed) return <AccessDenied />;
  const [groups, media, { group }] = await Promise.all([listTechGroups(), listMedia(), searchParams]);
  return (
    <>
      <PageHeader title="Add technology" back={{ href: "/admin/tech", label: "Tech stack" }} />
      {groups.length ? (
        <TechItemForm action={createTechItem} groups={groups} defaultGroupId={group} media={media} />
      ) : (
        <EmptyState>Create a group first.</EmptyState>
      )}
    </>
  );
}
