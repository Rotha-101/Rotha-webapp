import type { ReactNode } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "accent"
  | "success"
  | "attention"
  | "danger"
  | "done"
  | "code";

export type BadgeProps = {
  id?: string;
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
};

const VARIANT: Record<BadgeVariant, string> = {
  default: tokens.components["badge-pill"],
  secondary: tokens.components["badge-pill"],
  accent: tokens.overrides["badge-info"],
  success: tokens.overrides["badge-success"],
  attention: tokens.overrides["badge-warning"],
  danger:
    "inline-flex items-center px-2 h-5 rounded-full text-caption font-medium border border-danger-muted bg-danger-subtle text-danger",
  done: "inline-flex items-center px-2 h-5 rounded-full text-caption font-medium border border-done bg-done-subtle text-done",
  code: tokens.overrides["badge-code"],
};

export function Badge({
  id,
  variant = "default",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      id={id}
      className={cn("inline-flex items-center gap-1", VARIANT[variant], className)}
    >
      {children}
    </span>
  );
}
