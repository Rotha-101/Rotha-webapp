import type { Metadata } from "next";

import { CapabilityForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";

import { createCapability } from "../../../_actions/capabilities";

export const metadata: Metadata = { title: "New Service" };

export default async function NewServicePage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/services/new");
  if (!allowed) return <AccessDenied />;

  return (
    <>
      <PageHeader title="New Service" back={{ href: "/admin/services", label: "Services" }} />
      <CapabilityForm action={createCapability} />
    </>
  );
}
