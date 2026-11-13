import type { Metadata } from "next";

import { TrustMarkForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createTrustMark } from "../../../_actions/content";

export const metadata: Metadata = { title: "New client logo" };

export default async function NewTrustMarkPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/trust/new");
  if (!allowed) return <AccessDenied />;
  return (
    <>
      <PageHeader title="New client logo" back={{ href: "/admin/trust", label: "Client logos" }} />
      <TrustMarkForm action={createTrustMark} media={await listMedia()} />
    </>
  );
}
