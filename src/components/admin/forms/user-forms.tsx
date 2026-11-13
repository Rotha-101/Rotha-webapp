import { ActionForm } from "@/components/admin/action-form";
import { CheckboxField, SelectField, TextField } from "@/components/admin/fields";
import { Panel } from "@/components/admin/page-header";
import { SubmitButton } from "@/components/admin/submit-button";
import type { FormAction } from "@/lib/cms/action-state";

const ROLES = [
  { value: "editor", label: "Editor — edits content and uploads images" },
  { value: "admin", label: "Administrator — also deletes, manages SEO and users" },
];

const PASSWORD_HINT = "At least 12 characters. A passphrase of four or more words is easiest.";

export function NewUserForm({ action }: { action: FormAction }) {
  return (
    <ActionForm action={action} quiet idPrefix="new-user">
      <Panel title="Account" id="account">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="name" label="Name" max={80} required />
          <TextField name="email" label="Email" type="email" autoComplete="off" required />
        </div>
        <SelectField name="role" label="Role" defaultValue="editor" options={ROLES} required />
        <TextField name="password" label="Initial password" type="password" autoComplete="new-password" hint={PASSWORD_HINT} required />
      </Panel>
      <div>
        <SubmitButton>Create user</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function EditUserForm({
  action,
  user,
  isSelf,
}: {
  action: FormAction;
  user: { id: string; name: string; email: string; role: string; isActive: boolean };
  isSelf: boolean;
}) {
  return (
    <ActionForm action={action} idPrefix="user">
      <input type="hidden" name="id" value={user.id} />
      <Panel title="Account" id="account">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextField name="name" label="Name" defaultValue={user.name} max={80} required />
          <TextField name="email" label="Email" type="email" defaultValue={user.email} required />
        </div>
        <SelectField
          name="role"
          label="Role"
          defaultValue={user.role}
          options={ROLES}
          hint={isSelf ? "You cannot change your own role." : undefined}
          disabled={isSelf}
        />
        {/* A disabled select posts nothing; keep the value for self-edits. */}
        {isSelf ? <input type="hidden" name="role" value={user.role} /> : null}
        <CheckboxField
          name="isActive"
          label="Active — can sign in"
          defaultChecked={user.isActive}
          disabled={isSelf}
          hint="Deactivating signs the user out everywhere immediately."
        />
        {isSelf ? <input type="hidden" name="isActive" value="on" /> : null}
      </Panel>
      <div>
        <SubmitButton>Save user</SubmitButton>
      </div>
    </ActionForm>
  );
}

export function ResetPasswordForm({ action, userId }: { action: FormAction; userId: string }) {
  return (
    <ActionForm action={action} resetOnSuccess idPrefix="reset">
      <input type="hidden" name="id" value={userId} />
      <TextField name="password" label="New password" type="password" autoComplete="new-password" hint={PASSWORD_HINT} required />
      <div>
        <SubmitButton>Reset password</SubmitButton>
      </div>
    </ActionForm>
  );
}
