import type { Metadata } from "next";
import { Suspense } from "react";

import { ActionForm } from "@/components/admin/action-form";
import { ConfirmAction } from "@/components/admin/confirm-action";
import { TextAreaField, TextField } from "@/components/admin/fields";
import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { listArticleCategories } from "@/lib/cms/admin-queries";

import {
  createArticleCategory,
  deleteArticleCategory,
} from "../../../_actions/articles";

export const metadata: Metadata = { title: "Article Categories" };

export default async function ArticleCategoriesPage() {
  const { user, allowed } = await requirePagePermission(
    "content:write",
    "/admin/articles/categories",
  );
  if (!allowed) return <AccessDenied />;

  const categories = await listArticleCategories();
  const mayDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Article Categories"
        description="Manage topic filter tabs shown on the /articles hub."
        back={{ href: "/admin/articles", label: "Articles" }}
      />

      <Panel title="Add Category" id="new-category">
        <ActionForm action={createArticleCategory} idPrefix="category">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField name="name" label="Category Name" max={60} required />
            <TextField name="slug" label="Slug" hint="e.g. data-engineering" max={80} required />
          </div>
          <TextAreaField name="description" label="Description (optional)" rows={2} max={300} />
          <div className="flex justify-end">
            <SubmitButton>Add category</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      {categories.length ? (
        <ListPanel label="Existing categories">
          {categories.map((cat) => (
            <ListRow
              key={cat.id}
              href={`/articles?category=${cat.slug}`}
              title={cat.name}
              meta={cat.description || `/${cat.slug}`}
              actions={
                mayDelete ? (
                  <ConfirmAction
                    action={deleteArticleCategory}
                    fields={{ id: cat.id }}
                    triggerLabel="Delete"
                    title={`Delete "${cat.name}"?`}
                    body="Articles in this category will become uncategorized."
                    confirmLabel="Delete category"
                    pendingLabel="Deleting…"
                  />
                ) : null
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>No categories yet.</EmptyState>
      )}
    </>
  );
}
