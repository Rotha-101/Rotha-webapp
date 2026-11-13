import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TechGroupForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { getTechGroup } from "@/lib/cms/admin-queries";

import { updateTechGroup } from "../../../../_actions/content";

export const metadata: Metadata = { title: "Edit tech group" };

export default async function EditTechGroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { allowed } = await requirePagePermission("content:write", `/admin/tech/groups/${id}`);
  if (!allowed) return <AccessDenied />;
  const group = await getTechGroup(id);
  if (!group) notFound();
  return (
    <>
      <PageHeader title={group.title} back={{ href: "/admin/tech", label: "Tech stack" }} />
      <TechGroupForm action={updateTechGroup} group={group} />
    </>
  );
}
