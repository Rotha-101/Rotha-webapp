import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { ActionForm } from "@/components/admin/action-form";
import { TextField } from "@/components/admin/fields";
import { SubmitButton } from "@/components/admin/submit-button";
import { ThemeToggle } from "@/components/islands/theme-toggle";
import { Text } from "@/components/primitives/text";
import { SITE } from "@/content/site";
import * as tokens from "@/design/tokens";
import { getCurrentUser, safeNext } from "@/lib/auth/dal";
import { cn } from "@/lib/cn";

import { login } from "../_actions/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const next = safeNext((await searchParams).next);
  // Already signed in: skip the form.
  if (await getCurrentUser()) redirect(next);

  return (
    <main id="main" className="flex flex-1 items-center justify-center px-4 py-16">
      <div className={cn(tokens.overrides["admin-panel"], "flex w-full max-w-sm flex-col gap-6 p-8")}>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <p className={tokens.overrides["wordmark"]}>{SITE.wordmark}</p>
            <ThemeToggle variant="admin" />
          </div>
          <Text as="h1" variant="display-sm">
            Sign in to the CMS
          </Text>
          <Text variant="body-sm">Manage the content of the public site.</Text>
        </div>
        <ActionForm action={login} quiet>
          <input type="hidden" name="next" value={next} />
          <TextField name="email" label="Email" type="email" autoComplete="username" required />
          <TextField
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            required
          />
          <SubmitButton pendingLabel="Signing in…">Sign in</SubmitButton>
        </ActionForm>
      </div>
    </main>
  );
}
