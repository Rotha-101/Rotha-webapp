"use client";

import { Moon, Sun } from "lucide-react";

import { Icon } from "@/components/primitives/icon";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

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
        "inline-flex size-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 shadow-2xs transition-colors hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white cursor-pointer",
        tokens.overrides["focus-ring"],
        className,
      )}
    >
      {isDark ? (
        <Icon icon={Sun} size="sm" />
      ) : (
        <Icon icon={Moon} size="sm" />
      )}
    </button>
  );
}
