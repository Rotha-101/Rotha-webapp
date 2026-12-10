"use client";

import { SyncIcon } from "@primer/octicons-react";
import type { ReactNode } from "react";

import { useFormState } from "@/components/admin/action-form";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";

export function Spinner() {
  return (
    <span aria-hidden="true" className={`inline-flex ${tokens.overrides["spinner"]}`}>
      <Icon icon={SyncIcon} />
    </span>
  );
}

/** Disabled with a spinner and a "Saving…" label while the form's action runs. */
export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  variant = "primary",
  name,
  value,
}: {
  children: ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "secondary" | "danger";
  name?: string;
  value?: string;
}) {
  const { pending } = useFormState();
  return (
    <Button variant={variant} type="submit" disabled={pending} name={name} value={value}>
      {pending ? (
        <>
          <Spinner />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}
