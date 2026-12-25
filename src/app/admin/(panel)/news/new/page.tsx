import type { Metadata } from "next";

import { TechNewsForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listMedia } from "@/lib/cms/admin-queries";

import { createTechNews } from "../../../_actions/news";

export const metadata: Metadata = { title: "New News Item" };

export default async function NewTechNewsPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/news/new");
  if (!allowed) return <AccessDenied />;

  const media = await listMedia();

  return (
    <>
      <PageHeader title="New News Item" back={{ href: "/admin/news", label: "Tech News" }} />
      <TechNewsForm action={createTechNews} media={media} />
    </>
  );
}
