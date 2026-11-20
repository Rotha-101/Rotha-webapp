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
      className={cn(tokens.overrides["lang-switcher-group"], className)}
    >
      <button
        type="button"
        role="radio"
        aria-checked={locale === "en"}
        aria-label={t.switchToEn}
        onClick={() => setLocale("en")}
        className={cn(
          tokens.overrides["focus-ring"],
          "cursor-pointer select-none",
          locale === "en"
            ? tokens.overrides["lang-switcher-active"]
            : tokens.overrides["lang-switcher-inactive"],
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
          tokens.overrides["focus-ring"],
          "cursor-pointer select-none",
          locale === "km"
            ? tokens.overrides["lang-switcher-active"]
            : tokens.overrides["lang-switcher-inactive"],
        )}
      >
        {t.km}
      </button>
    </div>
  );
}
