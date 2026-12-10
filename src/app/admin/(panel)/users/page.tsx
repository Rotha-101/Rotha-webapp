import { PlusIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { Suspense } from "react";

import { Flash } from "@/components/admin/flash";
import { ListPanel, ListRow } from "@/components/admin/list-row";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { requirePagePermission } from "@/lib/auth/dal";
import { listUsers } from "@/lib/cms/admin-queries";
import { formatDateTime } from "@/lib/cms/format";

export const metadata: Metadata = { title: "Users" };

export default async function UsersPage() {
  const { user, allowed } = await requirePagePermission("users:manage", "/admin/users");
  if (!allowed) return <AccessDenied />;
  const users = await listUsers();

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title="Users"
        description="Editors can change content and upload images. Administrators can also delete, edit SEO settings and manage users."
        actions={
          <Button variant="primary" asChild>
            <NextLink href="/admin/users/new">
              <Icon icon={PlusIcon} />
              New user
            </NextLink>
          </Button>
        }
      />
      <ListPanel label="Users">
        {users.map((u) => (
          <ListRow
            key={u.id}
            href={`/admin/users/${u.id}`}
            title={u.name}
            meta={`${u.email} · ${u.lastLoginAt ? `last signed in ${formatDateTime(u.lastLoginAt)}` : "never signed in"}`}
            badges={
              <>
                <Badge>{u.role === "admin" ? "Administrator" : "Editor"}</Badge>
                {!u.isActive ? <Badge>Deactivated</Badge> : null}
                {u.id === user.id ? <Badge>You</Badge> : null}
              </>
            }
          />
        ))}
      </ListPanel>
    </>
  );
}
