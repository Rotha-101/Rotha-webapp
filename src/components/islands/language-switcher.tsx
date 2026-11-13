"use client";

import { useLanguage } from "@/lib/i18n";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export interface LanguageSwitcherProps {
  readonly className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const [locale, setLocale] = useLanguage();
  const t = TRANSLATIONS[locale].switcher;

  return (
    <div
      role="radiogroup"
      aria-label={t.ariaLabel}
      className={cn(
        "inline-flex h-9 items-center gap-1 rounded-md border border-neutral-200 bg-neutral-100 p-1 shadow-2xs transition-colors dark:border-neutral-800 dark:bg-neutral-900",
        className,
      )}
    >
      <button
        type="button"
        role="radio"
        aria-checked={locale === "en"}
        aria-label={t.switchToEn}
        onClick={() => setLocale("en")}
        className={cn(
          "inline-flex h-full items-center justify-center rounded-sm px-3 text-xs font-medium leading-none transition-all duration-150 cursor-pointer select-none",
          tokens.overrides["focus-ring"],
          locale === "en"
            ? "bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white"
            : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white",
        )}
      >
        {t.en}
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={locale === "km"}
        aria-label={t.switchToKm}
        onClick={() => setLocale("km")}
        className={cn(
          "inline-flex h-full items-center justify-center rounded-sm px-3 text-xs font-medium leading-none transition-all duration-150 cursor-pointer select-none",
          tokens.overrides["focus-ring"],
          locale === "km"
            ? "bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white"
            : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white",
        )}
      >
        {t.km}
      </button>
    </div>
  );
}
