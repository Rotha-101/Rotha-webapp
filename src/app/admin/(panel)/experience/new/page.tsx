import type { Metadata } from "next";

import { RoleForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createRole } from "../../../_actions/content";

export const metadata: Metadata = { title: "New role" };

export default async function NewRolePage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/experience/new");
  if (!allowed) return <AccessDenied />;
  return (
    <>
      <PageHeader title="New role" back={{ href: "/admin/experience", label: "Experience" }} />
      <RoleForm action={createRole} media={await listMedia()} />
    </>
  );
}
