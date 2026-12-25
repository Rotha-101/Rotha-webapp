import type { Metadata } from "next";

import { ArticleForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { listArticleCategories, listMedia } from "@/lib/cms/admin-queries";

import { createArticle } from "../../../_actions/articles";

export const metadata: Metadata = { title: "New Article" };

export default async function NewArticlePage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/articles/new");
  if (!allowed) return <AccessDenied />;

  const [categories, media] = await Promise.all([listArticleCategories(), listMedia()]);

  return (
    <>
      <PageHeader
        title="New Article"
        back={{ href: "/admin/articles", label: "Articles" }}
      />
      <ArticleForm action={createArticle} categories={categories} media={media} />
    </>
  );
}
