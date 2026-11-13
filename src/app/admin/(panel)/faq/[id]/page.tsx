import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DeletePanel } from "@/components/admin/delete-panel";
import { Flash } from "@/components/admin/flash";
import { FaqForm } from "@/components/admin/forms/content-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { FaqItem } from "@/components/data-display/faq-item";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getFaq } from "@/lib/cms/admin-queries";

import { deleteFaq, updateFaq } from "../../../_actions/content";

export const metadata: Metadata = { title: "Edit question" };

export default async function EditFaqPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/faq/${id}`);
  if (!allowed) return <AccessDenied />;
  const faq = await getFaq(id);
  if (!faq) notFound();

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader title="Edit question" back={{ href: "/admin/faq", label: "FAQ" }} />
      <FaqForm action={updateFaq} faq={faq} />
      <Panel title="Preview" id="preview" description="The saved version. Click the question to open it.">
        <FaqItem item={{ id: faq.id, question: faq.question, answer: faq.answer }} groupName="preview" />
      </Panel>
      {can(user.role, "content:delete") ? (
        <DeletePanel action={deleteFaq} id={faq.id} noun="question" name="this question" body={faq.question} />
      ) : null}
    </>
  );
}
