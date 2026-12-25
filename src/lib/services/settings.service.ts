import "server-only";

import { eq, sql } from "drizzle-orm";
import type { z } from "zod";

import { assertMedia } from "@/lib/cms/media-service";
import type {
  aboutSchema,
  appearanceSchema,
  ctaSchema,
  heroSchema,
  profileSchema,
  seoSchema,
  trustBarSchema,
} from "@/lib/cms/schemas";
import type { EditableSection, SectionHeaderSettings } from "@/lib/cms/settings-types";
import { getDb } from "@/lib/db";
import { siteSettings, type SiteSettingsRow } from "@/lib/db/schema";

const ROW = eq(siteSettings.id, 1);
const stamp = (userId: string) => ({ updatedAt: new Date(), updatedBy: userId });

export class SettingsService {
  async getSettings(): Promise<SiteSettingsRow> {
    const [settings] = await getDb().select().from(siteSettings).where(ROW);
    if (!settings) throw new Error("The CMS database has no content yet. Run `npm run db:seed`.");
    return settings;
  }

  async updateProfile(data: z.infer<typeof profileSchema>, userId: string): Promise<SiteSettingsRow> {
    const [row] = await getDb()
      .update(siteSettings)
      .set({ profile: data, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateSeo(data: z.infer<typeof seoSchema>, userId: string): Promise<SiteSettingsRow> {
    const [row] = await getDb()
      .update(siteSettings)
      .set({ seo: data, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateHero(data: z.infer<typeof heroSchema>, userId: string): Promise<SiteSettingsRow> {
    const { portraitMediaId, ...hero } = data;
    await assertMedia(portraitMediaId, "portraitMediaId", { raster: true });
    const [row] = await getDb()
      .update(siteSettings)
      .set({ hero, heroPortraitMediaId: portraitMediaId, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateAbout(data: z.infer<typeof aboutSchema>, userId: string): Promise<SiteSettingsRow> {
    const { photoMediaId, ...about } = data;
    await assertMedia(photoMediaId, "photoMediaId", { raster: true });
    const [row] = await getDb()
      .update(siteSettings)
      .set({ about, aboutPhotoMediaId: photoMediaId, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateCta(data: z.infer<typeof ctaSchema>, userId: string): Promise<SiteSettingsRow> {
    const [row] = await getDb()
      .update(siteSettings)
      .set({ cta: data, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateTrustBar(data: z.infer<typeof trustBarSchema>, userId: string): Promise<SiteSettingsRow> {
    const [row] = await getDb()
      .update(siteSettings)
      .set({ trustBar: data, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateAppearance(
    data: z.infer<typeof appearanceSchema>,
    userId: string,
  ): Promise<SiteSettingsRow> {
    const [row] = await getDb()
      .update(siteSettings)
      .set({ appearance: data, ...stamp(userId) })
      .where(ROW)
      .returning();
    return row;
  }

  async updateSectionHeader(
    section: EditableSection,
    header: SectionHeaderSettings,
    userId: string,
  ): Promise<SiteSettingsRow> {
    const [row] = await getDb()
      .update(siteSettings)
      .set({
        sectionHeaders: sql`jsonb_set(${siteSettings.sectionHeaders}, ${`{${section}}`}, ${JSON.stringify(header)}::jsonb)`,
        ...stamp(userId),
      })
      .where(ROW)
      .returning();
    return row;
  }
}

export const settingsService = new SettingsService();