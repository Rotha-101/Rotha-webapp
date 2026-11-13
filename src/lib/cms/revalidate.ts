import "server-only";

import { revalidatePath, updateTag } from "next/cache";

import { CMS_TAG } from "@/lib/cms/tags";

/**
 * Call after EVERY successful CMS mutation, from inside the server action.
 *
 * updateTag (not revalidateTag): it expires the data immediately, so the
 * editor who just saved sees the change on their next request instead of a
 * stale-while-revalidate copy. revalidatePath("/", "layout") additionally
 * marks every route under the root layout — the page, /llms.txt, sitemap,
 * manifest and OG image — and flushes the client router cache.
 */
export function revalidateCms(): void {
  updateTag(CMS_TAG);
  revalidatePath("/", "layout");
}
