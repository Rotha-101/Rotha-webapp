import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export interface TransProps {
  readonly en: ReactNode;
  readonly km: ReactNode;
  readonly className?: string;
}

/**
 * Renders bilingual text for both English and Khmer.
 * globals.css hides the inactive language based on html[lang].
 * This enables 0ms, zero-layout-shift language toggling and allows
 * search engines to index both languages while preserving Server Components.
 */
export function Trans({ en, km, className }: TransProps) {
  return (
    <>
      <span className={cn("lang-en", className)}>{en}</span>
      <span className={cn("lang-km", className)}>{km}</span>
    </>
  );
}
