import type { Metadata } from "next";

import { ActionButton } from "@/components/admin/action-button";
import { ActionForm } from "@/components/admin/action-form";
import { TextField } from "@/components/admin/fields";
import { PageHeader, Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import { requireUser } from "@/lib/auth/dal";

import { signOutOtherSessions } from "../../_actions/auth";
import { changePassword, updateAccount } from "../../_actions/users";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const user = await requireUser("/admin/account");

  return (
    <>
      <PageHeader title="My account" description={`You are signed in as ${user.role === "admin" ? "an administrator" : "an editor"}.`} />

      <Panel title="Details" id="details">
        <ActionForm action={updateAccount} idPrefix="account">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField name="name" label="Name" defaultValue={user.name} max={80} required />
            <TextField name="email" label="Email" type="email" defaultValue={user.email} autoComplete="username" required />
          </div>
          <div>
            <SubmitButton>Save details</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <Panel title="Change password" id="password" description="Your other sessions are signed out when the password changes.">
        <ActionForm action={changePassword} idPrefix="password" resetOnSuccess>
          <TextField name="currentPassword" label="Current password" type="password" autoComplete="current-password" required />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <TextField
              name="newPassword"
              label="New password"
              type="password"
              autoComplete="new-password"
              hint="At least 12 characters."
              required
            />
            <TextField name="confirmPassword" label="Repeat new password" type="password" autoComplete="new-password" required />
          </div>
          <div>
            <SubmitButton>Change password</SubmitButton>
          </div>
        </ActionForm>
      </Panel>

      <Panel title="Sessions" id="sessions" description="Signed in on another device you no longer use? End those sessions here.">
        <div>
          <ActionButton action={signOutOtherSessions} fields={{}} pendingLabel="Signing out…">
            Sign out other sessions
          </ActionButton>
        </div>
      </Panel>
    </>
  );
}
