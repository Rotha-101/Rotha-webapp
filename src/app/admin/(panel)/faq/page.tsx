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
import { getSettings, listFaqs } from "@/lib/cms/admin-queries";

import { deleteFaq } from "../../_actions/content";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const { user, allowed } = await requirePagePermission("content:write", "/admin/faq");
  if (!allowed) return <AccessDenied />;
  const [items, settings] = await Promise.all([listFaqs(), getSettings()]);
  const canDelete = can(user.role, "content:delete");

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="FAQ"
        description="Questions in the FAQ section. Also published as FAQPage structured data for search engines."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/faq/new">
              <Icon icon={PlusIcon} />
              New question
            </NextLink>
          </Button>
        }
      />
      {items.length ? (
        <ListPanel label="FAQ entries">
          {items.map((f, index) => (
            <ListRow
              key={f.id}
              href={`/admin/faq/${f.id}`}
              title={f.question}
              meta={f.answer}
              actions={
                <>
                  <ReorderButtons entity="faq" id={f.id} label={f.question} isFirst={index === 0} isLast={index === items.length - 1} />
                  {canDelete ? (
                    <ConfirmAction
                      action={deleteFaq}
                      fields={{ id: f.id }}
                      triggerLabel="Delete"
                      triggerAriaLabel={`Delete question: ${f.question}`}
                      triggerVariant="secondary"
                      title="Delete this question?"
                      body={f.question}
                      confirmLabel="Delete question"
                      pendingLabel="Deleting…"
                    />
                  ) : null}
                </>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>No questions yet.</EmptyState>
      )}
      <SectionHeaderPanel section="faq" header={settings.sectionHeaders.faq} publicLabel="FAQ" />
    </>
  );
}
