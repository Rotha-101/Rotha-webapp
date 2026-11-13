"use client";

import { startTransition, useActionState, useEffect, useId, useRef, type ReactNode } from "react";

import { Spinner } from "@/components/admin/submit-button";
import { useToast } from "@/components/admin/toaster";
import { Button, type ButtonVariant } from "@/components/primitives/button";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { IDLE, type FormAction } from "@/lib/cms/action-state";
import { cn } from "@/lib/cn";

export type ConfirmActionProps = {
  action: FormAction;
  /** Hidden inputs posted with the confirmation, e.g. { id }. */
  fields: Readonly<Record<string, string>>;
  triggerLabel: ReactNode;
  /** Required when the trigger text alone is ambiguous ("Delete" in a table). */
  triggerAriaLabel?: string;
  triggerVariant?: Exclude<ButtonVariant, "icon" | "primary">;
  title: string;
  body: ReactNode;
  confirmLabel: string;
  pendingLabel?: string;
};

/**
 * Destructive actions always ask first. A native <dialog> opened with
 * showModal(): focus trap, Escape and inert background for free (same as the
 * public mobile nav). Cancel is focused first, so a stray Enter cancels. On a
 * refusal — e.g. an image still in use — the dialog stays open and says why,
 * listing where the item is used.
 */
export function ConfirmAction({
  action,
  fields,
  triggerLabel,
  triggerAriaLabel,
  triggerVariant = "danger",
  title,
  body,
  confirmLabel,
  pendingLabel = "Working…",
}: ConfirmActionProps) {
  const [state, dispatch, pending] = useActionState(action, IDLE);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const toast = useToast();
  const titleId = useId();

  useEffect(() => {
    if (state.status === "success") {
      dialogRef.current?.close();
      toast("success", state.message);
    }
  }, [state, toast]);

  function open() {
    dialogRef.current?.showModal();
    cancelRef.current?.focus();
  }

  function confirm() {
    const formData = new FormData();
    for (const [key, value] of Object.entries(fields)) formData.set(key, value);
    startTransition(() => dispatch(formData));
  }

  return (
    <>
      <Button variant={triggerVariant} onClick={open} aria-label={triggerAriaLabel}>
        {triggerLabel}
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className={cn(tokens.overrides["dialog"], tokens.overrides["sheet-backdrop"])}
      >
        <div className="flex flex-col gap-4">
          <Text as="h2" id={titleId} variant="title-lg">
            {title}
          </Text>
          <div className="flex flex-col gap-2">
            {typeof body === "string" ? <Text variant="body-md">{body}</Text> : body}
          </div>

          {state.status === "error" ? (
            <div role="alert" className={tokens.overrides["error-summary"]}>
              <p>{state.message}</p>
              {state.usages?.length ? (
                <ul role="list" className="mt-2 flex list-disc flex-col gap-1 ps-5">
                  {state.usages.map((usage) => (
                    <li key={usage.href + usage.label}>
                      <a href={usage.href} className="underline underline-offset-4">
                        {usage.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <div className="mt-2 flex flex-wrap justify-end gap-3">
            <Button
              ref={cancelRef}
              variant="secondary"
              onClick={() => dialogRef.current?.close()}
              disabled={pending}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={confirm} disabled={pending}>
              {pending ? (
                <>
                  <Spinner />
                  {pendingLabel}
                </>
              ) : (
                confirmLabel
              )}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
