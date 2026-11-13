import type { Metadata } from "next";

import { FaqForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";

import { createFaq } from "../../../_actions/content";

export const metadata: Metadata = { title: "New question" };

export default async function NewFaqPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/faq/new");
  if (!allowed) return <AccessDenied />;
  return (
    <>
      <PageHeader title="New question" back={{ href: "/admin/faq", label: "FAQ" }} />
      <FaqForm action={createFaq} />
    </>
  );
}
