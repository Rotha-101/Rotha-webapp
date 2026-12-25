import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ArticleForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import {
  getArticleById,
  listArticleCategories,
  listMedia,
} from "@/lib/cms/admin-queries";

import { deleteArticle, updateArticle } from "../../../_actions/articles";

export const metadata: Metadata = { title: "Edit Article" };

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/articles/${id}`);
  if (!allowed) return <AccessDenied />;

  const [article, categories, media] = await Promise.all([
    getArticleById(id),
    listArticleCategories(),
    listMedia(),
  ]);
  if (!article) notFound();

  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${article.title}`}
        description={`Status: ${article.status.toUpperCase()}`}
        back={{ href: "/admin/articles", label: "Articles" }}
        actions={
          <Button variant="secondary" asChild>
            <a href={`/articles/${article.slug}`} target="_blank" rel="noopener noreferrer">
              View live ↗
            </a>
          </Button>
        }
      />

      <ArticleForm action={updateArticle} article={article} categories={categories} media={media} />

      {mayDelete ? (
        <Panel title="Delete Article" id="delete-article" description="Permanently remove this article.">
          <ConfirmAction
            action={deleteArticle}
            fields={{ id: article.id }}
            triggerLabel="Delete article"
            title={`Delete "${article.title}"?`}
            body="This permanently removes the article and cannot be undone."
            confirmLabel="Delete article"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
