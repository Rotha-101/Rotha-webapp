import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DeletePanel } from "@/components/admin/delete-panel";
import { Flash } from "@/components/admin/flash";
import { EditUserForm, ResetPasswordForm } from "@/components/admin/forms/user-forms";
import { AccessDenied, PageHeader, Panel } from "@/components/admin/page-header";
import { requirePagePermission } from "@/lib/auth/dal";
import { getUser } from "@/lib/cms/admin-queries";
import { formatDateTime } from "@/lib/cms/format";

import { deleteUser, resetUserPassword, updateUser } from "../../../_actions/users";

export const metadata: Metadata = { title: "Edit user" };

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user: me, allowed } = await requirePagePermission("users:manage", `/admin/users/${id}`);
  if (!allowed) return <AccessDenied />;
  const user = await getUser(id);
  if (!user) notFound();
  const isSelf = user.id === me.id;

  return (
    <>
      <Suspense>
        <Flash />
      </Suspense>
      <PageHeader
        title={user.name}
        description={user.lastLoginAt ? `Last signed in ${formatDateTime(user.lastLoginAt)}.` : "Has not signed in yet."}
        back={{ href: "/admin/users", label: "Users" }}
      />
      <EditUserForm action={updateUser} user={user} isSelf={isSelf} />
      {!isSelf ? (
        <>
          <Panel title="Reset password" id="reset" description="Sets a new password and signs them out everywhere.">
            <ResetPasswordForm action={resetUserPassword} userId={user.id} />
          </Panel>
          <DeletePanel
            action={deleteUser}
            id={user.id}
            noun="user"
            name={user.name}
            body="They can no longer sign in. Content they edited stays as it is."
          />
        </>
      ) : null}
    </>
  );
}
