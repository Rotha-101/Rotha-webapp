import { z } from "zod";

import { ForbiddenError, ValidationError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { can } from "@/lib/auth/permissions";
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

export const dynamic = "force-dynamic";

const settingsPatchSchema = z.object({
  section: z.enum([
    "profile",
    "seo",
    "hero",
    "about",
    "cta",
    "trustBar",
    "sectionHeader",
    "appearance",
  ]),
  data: z.unknown(),
});

// Internal settings row (contains admin UUIDs & media FKs): require auth.
// Public consumers should call GET /api/v1/site instead.
export const GET = defineApiHandler({
  permission: "content:write",
  async handler() {
    return settingsService.getSettings();
  },
});

export const PATCH = defineApiHandler({
  permission: "content:write",
  bodySchema: settingsPatchSchema,
  revalidate: true,
  async handler({ user, body }) {
    const { section, data } = body;

    switch (section) {
      case "profile": {
        const parsed = profileSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid profile data.", formatZod(parsed.error));
        return settingsService.updateProfile(parsed.data, user!.id);
      }
      case "seo": {
        if (!can(user!.role, "settings:write")) {
          throw new ForbiddenError("Only administrators can update SEO settings.");
        }
        const parsed = seoSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid SEO data.", formatZod(parsed.error));
        return settingsService.updateSeo(parsed.data, user!.id);
      }
      case "appearance": {
        const parsed = appearanceSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid appearance data.", formatZod(parsed.error));
        return settingsService.updateAppearance(parsed.data, user!.id);
      }
      case "hero": {
        const parsed = heroSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid hero data.", formatZod(parsed.error));
        return settingsService.updateHero(parsed.data, user!.id);
      }
      case "about": {
        const parsed = aboutSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid about data.", formatZod(parsed.error));
        return settingsService.updateAbout(parsed.data, user!.id);
      }
      case "cta": {
        const parsed = ctaSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid CTA data.", formatZod(parsed.error));
        return settingsService.updateCta(parsed.data, user!.id);
      }
      case "trustBar": {
        const parsed = trustBarSchema.safeParse(data);
        if (!parsed.success) throw new ValidationError("Invalid trust bar data.", formatZod(parsed.error));
        return settingsService.updateTrustBar(parsed.data, user!.id);
      }
      case "sectionHeader": {
        const headerContainerSchema = z.object({
          sectionName: z.enum(EDITABLE_SECTIONS),
          header: z.unknown(),
        });
        const container = headerContainerSchema.safeParse(data);
        if (!container.success) throw new ValidationError("Invalid section header container.", formatZod(container.error));

        const isAbout = container.data.sectionName === "about";
        const headerSchema = isAbout ? aboutHeaderSchema : sectionHeaderSchema;
        const parsedHeader = headerSchema.safeParse(container.data.header);
        if (!parsedHeader.success) throw new ValidationError("Invalid header data.", formatZod(parsedHeader.error));

        return settingsService.updateSectionHeader(container.data.sectionName, parsedHeader.data, user!.id);
      }
      default:
        throw new ValidationError(`Unknown section '${section}'.`);
    }
  },
});

function formatZod(error: z.ZodError): Record<string, string> {
  const issues: Record<string, string> = {};
  for (const issue of error.issues) {
    issues[issue.path.join(".")] = issue.message;
  }
  return issues;
}
