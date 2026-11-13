import type { Metadata } from "next";

import { TechGroupForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";

import { createTechGroup } from "../../../../_actions/content";

export const metadata: Metadata = { title: "New tech group" };

export default async function NewTechGroupPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/tech/groups/new");
  if (!allowed) return <AccessDenied />;
  return (
    <>
      <PageHeader title="New group" back={{ href: "/admin/tech", label: "Tech stack" }} />
      <TechGroupForm action={createTechGroup} />
    </>
  );
}
