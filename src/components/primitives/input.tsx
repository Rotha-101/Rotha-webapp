import type { ComponentProps } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Form controls for the admin. Server-safe (no hooks): the client form layer
// passes `invalid` and the ids of the hint/error text, and these turn them
// into aria-invalid / aria-describedby — the error is never colour alone.

type ControlState = {
  invalid?: boolean;
  describedBy?: string;
  // Layout only — width, margins. Never colour, radius or type.
  className?: string;
};

const CONTROL = cn(
  tokens.overrides["input"],
  tokens.overrides["input-hover"],
  tokens.overrides["input-invalid"],
  tokens.overrides["input-disabled"],
  tokens.overrides["focus-ring"],
);

export type InputProps = Omit<ComponentProps<"input">, "className"> &
  ControlState & {
    monospace?: boolean;
  };

export function Input({ invalid, describedBy, monospace, className, ...rest }: InputProps) {
  return (
    <input
      {...rest}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy || undefined}
      className={cn(CONTROL, monospace && tokens.overrides["input-mono"], className)}
    />
  );
}

export type TextareaProps = Omit<ComponentProps<"textarea">, "className"> & ControlState;

export function Textarea({ invalid, describedBy, className, ...rest }: TextareaProps) {
  return (
    <textarea
      {...rest}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy || undefined}
      className={cn(CONTROL, tokens.overrides["textarea"], className)}
    />
  );
}

export type SelectProps = Omit<ComponentProps<"select">, "className"> & ControlState;

export function Select({ invalid, describedBy, className, children, ...rest }: SelectProps) {
  return (
    <select
      {...rest}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy || undefined}
      className={cn(CONTROL, tokens.overrides["select"], className)}
    >
      {children}
    </select>
  );
}

export type CheckboxProps = Omit<ComponentProps<"input">, "className" | "type"> &
  ControlState;

export function Checkbox({ invalid, describedBy, className, ...rest }: CheckboxProps) {
  return (
    <input
      {...rest}
      type="checkbox"
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy || undefined}
      className={cn(tokens.overrides["checkbox"], tokens.overrides["focus-ring"], className)}
    />
  );
}
