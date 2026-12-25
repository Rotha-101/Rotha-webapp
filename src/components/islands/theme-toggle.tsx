"use client";

import { MoonIcon, SunIcon } from "@primer/octicons-react";

import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export type ThemeToggleProps = {
  readonly variant?: "tokyo" | "admin";
  readonly className?: string;
};

export function ThemeToggle({
  variant = "tokyo",
  className,
}: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [locale] = useLanguage();

  const isDark = resolvedTheme === "dark";
  const label =
    locale === "km"
      ? isDark
        ? "ប្ដូរទៅផ្ទៃភ្លឺ"
        : "ប្ដូរទៅផ្ទៃងងឹត"
      : isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        variant === "tokyo"
          ? tokens.overrides["tokyo-theme-toggle"]
          : tokens.components["button-icon-circular"],
        tokens.overrides["focus-ring"],
        className,
      )}
    >
      <Icon icon={isDark ? SunIcon : MoonIcon} />
    </button>
  );
}
