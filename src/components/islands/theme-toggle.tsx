"use client";

import { MoonIcon, SunIcon } from "@primer/octicons-react";

import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [locale] = useLanguage();

  const isDark = resolvedTheme === "dark";
  const ariaLabel =
    locale === "km"
      ? isDark
        ? "ប្តូរទៅពន្លឺ (Light mode)"
        : "ប្តូរទៅងងឹត (Dark mode)"
      : isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={toggleTheme}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md border border-transparent bg-transparent text-fg-muted hover:bg-hover hover:text-fg transition-colors cursor-pointer",
        tokens.overrides["focus-ring"],
        className,
      )}
    >
      {isDark ? <Icon icon={SunIcon} size="sm" /> : <Icon icon={MoonIcon} size="sm" />}
    </button>
  );
}
