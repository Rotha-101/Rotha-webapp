import type { ComponentProps, ReactNode } from "react";

import { Slot } from "@/components/primitives/slot";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "default"
  | "secondary"
  | "danger"
  | "invisible"
  | "text-link"
  | "icon";

export type ButtonSize = "small" | "medium" | "large";

type ButtonBase = Omit<
  ComponentProps<"button">,
  "type" | "className" | "children"
> & {
  asChild?: boolean;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
  type?: "button" | "submit" | "reset";
};

export type ButtonProps =
  | (ButtonBase & {
      variant: "primary" | "default" | "secondary" | "danger" | "invisible" | "text-link";
      size?: ButtonSize;
    })
  | (ButtonBase & {
      variant: "icon";
      size?: "compact" | "touch";
      // An icon-only button with no accessible name must not compile.
      "aria-label": string;
    });

const BASE = "inline-flex items-center justify-center gap-2 whitespace-nowrap";

const ICON_COMPACT = tokens.components["button-icon-circular"];
// The touch override only swaps the 32px size for 40px; twMerge keeps the
// border and radius from the base token.
const ICON_TOUCH = cn(
  tokens.components["button-icon-circular"],
  tokens.overrides["button-icon-touch"],
);

const DEFAULT_SHAPE = cn(
  tokens.components["button-secondary"],
  tokens.overrides["button-secondary-hover"],
  tokens.overrides["button-disabled"],
  tokens.overrides["focus-ring"],
);

const INVISIBLE_SHAPE = cn(
  tokens.components["button-text-link"],
  tokens.overrides["button-disabled"],
  tokens.overrides["focus-ring-inline"],
  "h-8 px-3 rounded-md hover:bg-hover",
);

const VARIANT = {
  primary: cn(
    tokens.components["button-primary"],
    tokens.overrides["button-disabled"],
    tokens.overrides["focus-ring"],
  ),
  default: DEFAULT_SHAPE,
  secondary: DEFAULT_SHAPE,
  danger: cn(
    tokens.overrides["button-danger"],
    tokens.overrides["button-danger-hover"],
    tokens.overrides["button-disabled"],
    tokens.overrides["focus-ring"],
  ),
  invisible: INVISIBLE_SHAPE,
  "text-link": INVISIBLE_SHAPE,
  icon: cn(
    ICON_TOUCH,
    tokens.overrides["button-secondary-hover"],
    tokens.overrides["button-disabled"],
    tokens.overrides["focus-ring"],
  ),
} as const satisfies Record<ButtonVariant, string>;

const SIZE_DELTA: Record<ButtonSize, string> = {
  small: "h-7 px-2 text-caption gap-1",
  medium: "",
  large: "h-10 px-4 text-sm",
};

export function Button({
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const isIcon = variant === "icon";
  const shape =
    isIcon && size === "compact"
      ? cn(
          ICON_COMPACT,
          tokens.overrides["button-secondary-hover"],
          tokens.overrides["button-disabled"],
          tokens.overrides["focus-ring"],
        )
      : VARIANT[variant];

  const sizeClass =
    !isIcon && size && size !== "medium" ? SIZE_DELTA[size] : "";

  const classes = cn(BASE, shape, sizeClass, className);

  if (asChild) {
    return (
      <Slot
        aria-busy={loading || undefined}
        className={classes}
        {...rest}
      >
        {children}
      </Slot>
    );
  }

  return (
    <button
      type={type}
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="size-3.5 shrink-0 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin"
        />
      ) : null}
      {children}
    </button>
  );
}
