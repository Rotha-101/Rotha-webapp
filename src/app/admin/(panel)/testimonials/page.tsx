import { PlusIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { ConfirmAction } from "@/components/admin/confirm-action";
import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { SectionHeaderPanel } from "@/components/admin/section-header-panel";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { requirePagePermission } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { getSettings, listTestimonials } from "@/lib/cms/admin-queries";

import { deleteTestimonial } from "../../_actions/content";

export const metadata: Metadata = { title: "Testimonials" };

export default async function TestimonialsPage() {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/testimonials");
  if (!allowed) return <AccessDenied />;
  const [items, settings] = await Promise.all([listTestimonials(), getSettings()]);
  const canDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Testimonials"
        description="Quotes in the Testimonials section, in this order."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/testimonials/new">
              <Icon icon={PlusIcon} />
              New testimonial
            </NextLink>
          </Button>
        }
      />
      {items.length ? (
        <ListPanel label="Testimonials">
          {items.map((t, index) => (
            <ListRow
              key={t.id}
              href={`/admin/testimonials/${t.id}`}
              title={t.name}
              meta={`“${t.quote}”`}
              actions={
                <>
                  <ReorderButtons entity="testimonials" id={t.id} label={t.name} isFirst={index === 0} isLast={index === items.length - 1} />
                  {canDelete ? (
                    <ConfirmAction
                      action={deleteTestimonial}
                      fields={{ id: t.id }}
                      triggerLabel="Delete"
                      triggerAriaLabel={`Delete testimonial from ${t.name}`}
                      triggerVariant="secondary"
                      title={`Delete ${t.name}'s testimonial?`}
                      body="The quote disappears from the site immediately."
                      confirmLabel="Delete testimonial"
                      pendingLabel="Deleting…"
                    />
                  ) : null}
                </>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>No testimonials yet.</EmptyState>
      )}
      <SectionHeaderPanel section="testimonials" header={settings.sectionHeaders.testimonials} publicLabel="Testimonials" />
    </>
  );
}
