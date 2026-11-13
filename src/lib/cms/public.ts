import "server-only";

import { createHash } from "node:crypto";

import { asc, eq, inArray } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { cache } from "react";

import { buildSiteData, type SiteData } from "@/lib/cms/mappers";
import { CMS_TAG } from "@/lib/cms/tags";
import { getDb } from "@/lib/db";
import * as t from "@/lib/db/schema";

// The public site's only read path. One cached snapshot of all CMS content,
// tagged "cms": every admin mutation calls revalidateCms(), which expires the
// tag, and Next copies the tag onto the prerendered page, so `/` (and
// /llms.txt, the sitemap, the OG image) re-render from fresh data on the next
// request. Without cacheComponents (next.config keeps it off) unstable_cache is
// the documented way to cache a non-fetch read.

async function loadSiteData(): Promise<SiteData> {
  const db = getDb();
  const [settings] = await db.select().from(t.siteSettings).where(eq(t.siteSettings.id, 1));
  if (!settings) {
    throw new Error(
      "The CMS database has no content yet. Run `npm run db:migrate && npm run db:seed`.",
    );
  }

  const [projects, roles, testimonials, faqs, techGroups, techItems, trustMarks] =
    await Promise.all([
      db.select().from(t.projects).orderBy(asc(t.projects.sortOrder), asc(t.projects.createdAt)),
      db.select().from(t.experienceRoles).orderBy(asc(t.experienceRoles.sortOrder), asc(t.experienceRoles.createdAt)),
      db.select().from(t.testimonials).orderBy(asc(t.testimonials.sortOrder), asc(t.testimonials.createdAt)),
      db.select().from(t.faqItems).orderBy(asc(t.faqItems.sortOrder), asc(t.faqItems.createdAt)),
      db.select().from(t.techGroups).orderBy(asc(t.techGroups.sortOrder), asc(t.techGroups.createdAt)),
      db.select().from(t.techItems).orderBy(asc(t.techItems.sortOrder), asc(t.techItems.createdAt)),
      db.select().from(t.trustMarks).orderBy(asc(t.trustMarks.sortOrder), asc(t.trustMarks.createdAt)),
    ]);

  const mediaIds = [
    settings.heroPortraitMediaId,
    settings.aboutPhotoMediaId,
    ...projects.map((p) => p.screenshotMediaId),
    ...roles.map((r) => r.logoMediaId),
    ...testimonials.flatMap((x) => (x.avatarMediaId ? [x.avatarMediaId] : [])),
    ...techItems.map((x) => x.logoMediaId),
    ...trustMarks.flatMap((x) => (x.logoMediaId ? [x.logoMediaId] : [])),
  ];
  const media = await db.select().from(t.media).where(inArray(t.media.id, [...new Set(mediaIds)]));

  return buildSiteData({ settings, media, projects, roles, testimonials, faqs, techGroups, techItems, trustMarks });
}

// unstable_cache entries outlive a single build (they persist across builds
// and deployments), so the key names the database and the deployment: an e2e
// build against the test database, or a deploy whose mapper changed shape,
// can never serve another one's cached snapshot.
const CACHE_KEY = [
  "cms-site-data-v7",
  createHash("sha256").update(process.env.DATABASE_URL ?? "").digest("hex").slice(0, 12),
  process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "local",
];

// React cache() dedupes within one render (layout + sections + metadata all
// ask); unstable_cache persists across requests until the tag is expired.
export const getSiteData = cache(unstable_cache(loadSiteData, CACHE_KEY, { tags: [CMS_TAG] }));
