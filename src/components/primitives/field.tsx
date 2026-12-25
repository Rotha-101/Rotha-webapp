import type { ReactNode } from "react";
import { AlertIcon } from "@primer/octicons-react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

/** The ids a control must reference so its hint and error are announced. */
export const fieldIds = (id: string) => ({
  hint: `${id}-hint`,
  error: `${id}-error`,
});

export function describedBy(id: string, hint?: ReactNode, error?: string) {
  const ids = fieldIds(id);
  return [hint ? ids.hint : "", error ? ids.error : ""].filter(Boolean).join(" ");
}

export type FieldProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  // Right-aligned extra beside the label, e.g. a live character counter.
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
};

// Label → control → hint → error, always in that order and always wired by
// id. The required marker is text, not just an asterisk colour.
export function Field({
  id,
  label,
  hint,
  error,
  required,
  aside,
  className,
  children,
}: FieldProps) {
  const ids = fieldIds(id);
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className={tokens.overrides["label"]}>
          {label}
          {required ? (
            <span className={tokens.overrides["field-hint"]}> (required)</span>
          ) : null}
        </label>
        {aside}
      </div>
      {children}
      {hint ? (
        <p id={ids.hint} className={tokens.overrides["field-hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={ids.error} className={cn("flex items-center gap-1", tokens.overrides["field-error"])}>
          <span aria-hidden="true" className="inline-flex shrink-0">
            <AlertIcon size={14} />
          </span>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
