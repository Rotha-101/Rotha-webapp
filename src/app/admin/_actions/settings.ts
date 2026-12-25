"use server";

import { z } from "zod";

import { defineAction } from "@/lib/cms/define-action";
import {
  aboutHeaderSchema,
  aboutSchema,
  appearanceSchema,
  ctaSchema,
  heroSchema,
  profileSchema,
  sectionHeaderSchema,
  seoSchema,
  trustBarSchema,
} from "@/lib/cms/schemas";
import { EDITABLE_SECTIONS } from "@/lib/cms/settings-types";
import { settingsService } from "@/lib/services/settings.service";

export const updateSectionHeader = defineAction({
  permission: "content:write",
  schema: z
    .looseObject({ section: z.enum(EDITABLE_SECTIONS) })
    .transform((value, ctx) => {
      const schema = value.section === "about" ? aboutHeaderSchema : sectionHeaderSchema;
      const parsed = schema.safeParse(value);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) ctx.addIssue({ ...issue, path: issue.path });
        return z.NEVER;
      }
      return { section: value.section, header: parsed.data };
    }),
  async run({ user, data }) {
    await settingsService.updateSectionHeader(data.section, data.header, user.id);
    return "Section heading saved. The site is updated.";
  },
});

export const updateHero = defineAction({
  permission: "content:write",
  schema: heroSchema,
  async run({ user, data }) {
    await settingsService.updateHero(data, user.id);
    return "Hero saved. The site is updated.";
  },
});

export const updateAbout = defineAction({
  permission: "content:write",
  schema: aboutSchema,
  async run({ user, data }) {
    await settingsService.updateAbout(data, user.id);
    return "About section saved. The site is updated.";
  },
});

export const updateCta = defineAction({
  permission: "content:write",
  schema: ctaSchema,
  async run({ user, data }) {
    await settingsService.updateCta(data, user.id);
    return "Contact section saved. The site is updated.";
  },
});

export const updateProfile = defineAction({
  permission: "content:write",
  schema: profileSchema,
  async run({ user, data }) {
    await settingsService.updateProfile(data, user.id);
    return "Profile saved. The site is updated.";
  },
});

export const updateSeo = defineAction({
  permission: "settings:write",
  schema: seoSchema,
  async run({ user, data }) {
    await settingsService.updateSeo(data, user.id);
    return "SEO and metadata saved. The site is updated.";
  },
});

export const updateTrustBar = defineAction({
  permission: "content:write",
  schema: trustBarSchema,
  async run({ user, data }) {
    await settingsService.updateTrustBar(data, user.id);
    return "Trust bar saved. The site is updated.";
  },
});

export const updateAppearance = defineAction({
  permission: "content:write",
  schema: appearanceSchema,
  async run({ user, data }) {
    await settingsService.updateAppearance(data, user.id);
    return "Appearance, hero, backdrops & visibility saved. The site is updated.";
  },
});
