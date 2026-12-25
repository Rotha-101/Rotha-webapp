import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { TechNewsForm } from "@/components/admin/forms/knowledge-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getTechNewsById, listMedia } from "@/lib/cms/admin-queries";

import { deleteTechNews, updateTechNews } from "../../../_actions/news";

export const metadata: Metadata = { title: "Edit News Item" };

export default async function EditTechNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { user, allowed } = await requirePagePermission("content:write", `/admin/news/${id}`);
  if (!allowed) return <AccessDenied />;

  const [news, media] = await Promise.all([getTechNewsById(id), listMedia()]);
  if (!news) notFound();

  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={`Edit: ${news.title}`}
        description={`${news.category} · ${news.status.toUpperCase()}`}
        back={{ href: "/admin/news", label: "Tech News" }}
        actions={
          <Button variant="secondary" asChild>
            <a href={`/news/${news.slug}`} target="_blank" rel="noopener noreferrer">
              View live ↗
            </a>
          </Button>
        }
      />

      <TechNewsForm action={updateTechNews} news={news} media={media} />

      {mayDelete ? (
        <Panel title="Delete News Item" id="delete-news">
          <ConfirmAction
            action={deleteTechNews}
            fields={{ id: news.id }}
            triggerLabel="Delete news item"
            title={`Delete "${news.title}"?`}
            body="This permanently removes the news item and cannot be undone."
            confirmLabel="Delete news item"
            pendingLabel="Deleting…"
          />
        </Panel>
      ) : null}
    </>
  );
}
