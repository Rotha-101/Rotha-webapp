import { PlusIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, EmptyState, PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { requirePagePermission } from "@/lib/auth/dal";
import { listCapabilities } from "@/lib/cms/admin-queries";

export const metadata: Metadata = { title: "Services & Capabilities" };

export default async function AdminServicesPage() {
  const { allowed } = await requirePagePermission("content:write", "/admin/services");
  if (!allowed) return <AccessDenied />;

  const items = await listCapabilities();

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Services & Capabilities"
        description="Controls the 3 service cards in #services and the teasers on the homepage hero."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/services/new">
              <Icon icon={PlusIcon} />
              New service
            </NextLink>
          </Button>
        }
      />

      {items.length ? (
        <ListPanel label="Services">
          {items.map((item) => (
            <ListRow
              key={item.id}
              href={`/admin/services/${item.id}`}
              title={item.title}
              meta={`${item.icon} · Order ${item.sortOrder} · ${item.body}`}
              badges={<Badge>{item.isVisible ? "Visible" : "Hidden"}</Badge>}
              actions={
                <Button variant="secondary" asChild>
                  <NextLink href={`/admin/services/${item.id}`}>Edit</NextLink>
                </Button>
              }
            />
          ))}
        </ListPanel>
      ) : (
        <EmptyState>No services created yet.</EmptyState>
      )}
    </>
  );
}
