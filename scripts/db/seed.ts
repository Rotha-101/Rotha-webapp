// Seeds the CMS database from src/content/*.ts — the content the site shipped
// with before the CMS existed — so the first database-backed render is
// identical to the old static one.
//
//   npm run db:seed          no-op if already seeded
//   npm run db:seed:reset    wipes content + media (never users) and reseeds
//
// Every record goes through the same zod schema the admin actions use, so if
// this script passes, the admin forms accept today's content unchanged.
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

import { sql } from "drizzle-orm";

import * as t from "@/lib/db/schema";
import { mediaKey, processImage } from "@/lib/media/process";
import { getStorage } from "@/lib/media/storage";

import { connect } from "./connect";
import {
  about,
  cta,
  faqs,
  hero,
  mediaIdByPath,
  mediaPaths,
  problems,
  profile,
  projects,
  roles,
  sectionHeaders,
  seo,
  techGroups,
  techItems,
  testimonials,
  trustBar,
  trustMarks,
} from "./seed-data";

const reset = process.argv.includes("--reset");

if (problems.length) {
  console.error(`seed: src/content does not pass the CMS schemas (${problems.length}):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}

// ------------------------------------------------------------------ write

const { db, close } = connect();
const storage = getStorage();

try {
  const existing = await db.select({ id: t.siteSettings.id }).from(t.siteSettings);
  if (existing.length && !reset) {
    console.log("seed: database already has content — nothing to do (use --reset to reseed).");
    process.exit(0);
  }

  if (reset) {
    const oldMedia = await db.select({ key: t.media.key, url: t.media.url }).from(t.media);
    await db.execute(sql`TRUNCATE ${t.techItems}, ${t.techGroups}, ${t.trustMarks}, ${t.faqItems},
      ${t.testimonials}, ${t.experienceRoles}, ${t.projects}, ${t.siteSettings}, ${t.media} CASCADE`);
    await Promise.all(oldMedia.map((m) => storage.delete(m.key, m.url).catch(() => {})));
    console.log(`seed: reset — removed ${oldMedia.length} media object(s).`);
  }

  // Upload first, insert second: a failed upload must not leave half a site.
  const mediaRows: (typeof t.media.$inferInsert)[] = [];
  for (const path of mediaPaths) {
    const image = await processImage(await readFile(path));
    const key = mediaKey(image.ext);
    const { url } = await storage.put(key, image.body, image.mime);
    mediaRows.push({
      id: mediaIdByPath.get(path),
      storage: storage.kind,
      key,
      url,
      originalFilename: basename(path),
      mime: image.mime,
      bytes: image.body.length,
      width: image.width,
      height: image.height,
      blurDataUrl: image.blurDataUrl,
    });
  }

  await db.transaction(async (tx) => {
    await tx.insert(t.media).values(mediaRows);

    const { portraitMediaId, ...heroSettings } = hero;
    const { photoMediaId, ...aboutSettings } = about;
    await tx.insert(t.siteSettings).values({
      id: 1,
      profile,
      seo,
      hero: heroSettings,
      about: aboutSettings,
      cta,
      trustBar,
      sectionHeaders,
      heroPortraitMediaId: portraitMediaId,
      aboutPhotoMediaId: photoMediaId,
    });

    await tx.insert(t.projects).values(projects);
    await tx.insert(t.experienceRoles).values(roles);
    await tx.insert(t.testimonials).values(
      testimonials.map((item) =>
        item.avatarKind === "photo"
          ? { sortOrder: item.sortOrder, name: item.name, title: item.title, quote: item.quote, avatarMediaId: item.avatarMediaId }
          : { sortOrder: item.sortOrder, name: item.name, title: item.title, quote: item.quote, initials: item.initials, tone: item.tone },
      ),
    );
    await tx.insert(t.faqItems).values(faqs);
    await tx
      .insert(t.techGroups)
      .values(techGroups.map(({ id, sortOrder, title, descriptor }) => ({ id, sortOrder, title, descriptor })));
    await tx.insert(t.techItems).values(techItems);
    await tx.insert(t.trustMarks).values(trustMarks);
  });

  console.log(
    `seed: ${mediaRows.length} images (${storage.kind}), ${projects.length} projects, ${roles.length} roles, ` +
      `${testimonials.length} testimonials, ${faqs.length} FAQ, ${techGroups.length} tech groups / ${techItems.length} items, ` +
      `${trustMarks.length} trust marks.`,
  );
} finally {
  await close();
}
