"use client";

import { useTransition, type ReactNode } from "react";

import { Spinner } from "@/components/admin/submit-button";
import { useToast } from "@/components/admin/toaster";
import { Button, type ButtonVariant } from "@/components/primitives/button";
import { IDLE, type FormAction } from "@/lib/cms/action-state";

/** A one-click, non-destructive action (e.g. "Make featured"). The UI only
 *  changes once the server confirms — no optimistic flip that could lie. */
export function ActionButton({
  action,
  fields,
  children,
  pendingLabel = "Working…",
  variant = "secondary",
  "aria-label": ariaLabel,
}: {
  action: FormAction;
  fields: Readonly<Record<string, string>>;
  children: ReactNode;
  pendingLabel?: string;
  variant?: Exclude<ButtonVariant, "icon" | "danger">;
  "aria-label"?: string;
}) {
  const [pending, startTransition] = useTransition();
  const toast = useToast();

  function run() {
    const formData = new FormData();
    for (const [key, value] of Object.entries(fields)) formData.set(key, value);
    startTransition(async () => {
      const result = await action(IDLE, formData);
      if (result.status !== "idle") toast(result.status === "success" ? "success" : "error", result.message);
    });
  }

  return (
    <Button variant={variant} onClick={run} disabled={pending} aria-label={ariaLabel}>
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
