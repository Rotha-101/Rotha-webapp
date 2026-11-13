import type { Metadata } from "next";

import { NewUserForm } from "@/components/admin/forms/user-forms";
import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";

import { createUser } from "../../../_actions/users";

export const metadata: Metadata = { title: "New user" };

export default async function NewUserPage() {
  const { allowed } = await requirePagePermission("users:manage", "/admin/users/new");
  if (!allowed) return <AccessDenied />;
  return (
    <>
      <PageHeader
        title="New user"
        description="Share the initial password with them privately; they can change it from My account."
        back={{ href: "/admin/users", label: "Users" }}
      />
      <NewUserForm action={createUser} />
    </>
  );
}
