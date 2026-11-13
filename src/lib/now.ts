import { cache } from "react";

/**
 * The ONLY `new Date()` permitted in the codebase: a second one lets two parts
 * of the same page disagree about "now", and a client-side clock risks a
 * hydration mismatch. Consumed by the duration math in src/lib/duration.ts and
 * the footer copyright year.
 *
 * A per-render value (React cache), not a module constant: the page is now
 * regenerated on CMS edits and daily (revalidate) rather than once per build,
 * and a module-level Date would freeze at a warm server's cold start.
 */
export const getNow = cache((): Date => new Date());
