// Converts src/content/*.ts — the content the site shipped with before the
// CMS existed — into CMS records, validating each one with the same zod schema
// the admin actions use. No database access: seed.ts writes these records, and
// tests/unit/seed-content.test.ts asserts `problems` stays empty, so the
// schemas can never drift away from the real content.
import { randomUUID } from "node:crypto";

import type { z } from "zod";

import type { AvatarSource } from "@/content/types";

import { ABOUT } from "@/content/about";
import { CTA } from "@/content/cta";
import { EXPERIENCE } from "@/content/experience";
import { FAQ } from "@/content/faq";
import { FOOTER } from "@/content/footer";
import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import { TECH } from "@/content/tech";
import { TESTIMONIALS } from "@/content/testimonials";
import { TRUST_BAR } from "@/content/trust-bar";
import { WORK } from "@/content/work";
import { formatRichText } from "@/lib/cms/rich-text";
import {
  aboutHeaderSchema,
  aboutSchema,
  ctaSchema,
  faqSchema,
  heroSchema,
  profileSchema,
  projectSchema,
  roleSchema,
  sectionHeaderSchema,
  seoSchema,
  techGroupSchema,
  techItemSchema,
  testimonialSchema,
  trustBarSchema,
  trustMarkSchema,
} from "@/lib/cms/schemas";

// ---------------------------------------------------------------- media

// The loader hook turns each image import into { src: <absolute path> }.
type ImportedImage = { readonly src: string };

export const mediaIdByPath = new Map<string, string>();
export const mediaPaths: string[] = [];

function mediaId(image: unknown): string {
  const path = (image as ImportedImage).src;
  let id = mediaIdByPath.get(path);
  if (!id) {
    id = randomUUID();
    mediaIdByPath.set(path, id);
    mediaPaths.push(path);
  }
  return id;
}

// ------------------------------------------------------------- validate

export const problems: string[] = [];

function check<S extends z.ZodType>(label: string, schema: S, input: unknown): z.output<S> {
  const result = schema.safeParse(input);
  if (!result.success) {
    for (const issue of result.error.issues) {
      problems.push(`${label} › ${issue.path.join(".") || "(root)"}: ${issue.message}`);
    }
    return undefined as z.output<S>;
  }
  return result.data;
}

export const profile = check("site profile", profileSchema, {
  name: SITE.name,
  jobTitle: SITE.jobTitle,
  wordmark: SITE.wordmark,
  tagline: FOOTER.brand.tagline,
  locationLabel: SITE.locationLabel,
  locality: SITE.locality,
  region: SITE.region,
  countryCode: SITE.countryCode,
  timeZone: SITE.timeZone,
  email: SITE.email,
  phoneLabel: SITE.phoneLabel,
  phoneHref: SITE.phoneHref,
  availability: SITE.availability,
  social: SITE.social,
});

export const seo = check("site seo", seoSchema, {
  title: SITE.title,
  titleTemplate: SITE.titleTemplate,
  description: SITE.description,
  keywords: SITE.keywords,
  ogTitle: SITE.ogTitle,
  ogDescription: SITE.ogDescription,
  twitterTitle: SITE.twitterTitle,
  twitterDescription: SITE.twitterDescription,
  // Optional in the schema; the content may omit it (no X account).
  twitterHandle: "twitterHandle" in SITE ? (SITE as { twitterHandle?: string }).twitterHandle : undefined,
  locale: SITE.locale,
});

export const hero = check("hero", heroSchema, {
  ...HERO,
  portraitMediaId: mediaId(HERO.portrait.src),
  portraitAlt: HERO.portrait.alt,
});

export const about = check("about", aboutSchema, {
  photoMediaId: mediaId(ABOUT.photo.src),
  photoAlt: ABOUT.photo.alt,
  paragraphs: ABOUT.paragraphs.map(formatRichText),
  quickBitsLead: ABOUT.quickBitsLead,
  quickBits: ABOUT.quickBits,
  closing: ABOUT.closing,
});

const contactRow = (id: "email" | "phone") => {
  const row = CTA.contacts.find((c) => c.id === id);
  if (!row) throw new Error(`cta.ts has no "${id}" contact row`);
  return row;
};
// The CMS derives the contact values from the profile; make sure that loses
// nothing before relying on it.
if (contactRow("email").value !== SITE.email) problems.push("cta email row differs from SITE.email");
if (contactRow("phone").value !== SITE.phoneLabel) problems.push("cta phone row differs from SITE.phoneLabel");

export const cta = check("cta", ctaSchema, {
  ...CTA,
  contacts: {
    email: contactRow("email"),
    phone: contactRow("phone"),
  },
});

export const trustBar = check("trust bar", trustBarSchema, { intro: TRUST_BAR.intro });

export const sectionHeaders = {
  work: check("work header", sectionHeaderSchema, WORK.header),
  about: check("about header", aboutHeaderSchema, ABOUT.header),
  stack: check("stack header", sectionHeaderSchema, TECH.header),
  experience: check("experience header", sectionHeaderSchema, EXPERIENCE.header),
  testimonials: check("testimonials header", sectionHeaderSchema, TESTIMONIALS.header),
  faq: check("faq header", sectionHeaderSchema, FAQ.header),
};

export const projects = WORK.projects.map((p, i) => ({
  featured: p.featured,
  sortOrder: i,
  ...check(`project ${p.id}`, projectSchema, {
    ...p,
    screenshotMediaId: mediaId(p.screenshot.src),
    screenshotAlt: p.screenshot.alt,
  }),
}));
if (projects.filter((p) => p.featured).length !== 1) {
  problems.push("work.ts must have exactly one featured project");
}

export const roles = EXPERIENCE.roles.map((r, i) => ({
  sortOrder: i,
  ...check(`role ${r.id}`, roleSchema, {
    ...r,
    logoMediaId: mediaId(r.logo),
    startMonth: r.startISO,
    endMonth: r.endISO,
  }),
}));

export const testimonials = TESTIMONIALS.items.map((item, i) => {
  const avatar = item.avatar as AvatarSource;
  const input =
    "src" in avatar
      ? { ...item, avatarKind: "photo", avatarMediaId: mediaId(avatar.src) }
      : { ...item, avatarKind: "initials", ...avatar };
  return { sortOrder: i, ...check(`testimonial ${item.id}`, testimonialSchema, input) };
});

export const faqs = FAQ.items.map((item, i) => ({
  sortOrder: i,
  ...check(`faq ${item.id}`, faqSchema, item),
}));

export const techGroups = TECH.groups.map((group, i) => ({
  id: randomUUID(),
  sortOrder: i,
  ...check(`tech group ${group.id}`, techGroupSchema, group),
  items: group.items,
}));
export const techItems = techGroups.flatMap((group) =>
  group.items.map((item, i) => ({
    sortOrder: i,
    ...check(`tech item ${item.name}`, techItemSchema, {
      ...item,
      groupId: group.id,
      logoMediaId: mediaId(item.logo),
    }),
  })),
);

export const trustMarks = TRUST_BAR.marks.map((mark, i) => ({
  sortOrder: i,
  ...check(`trust mark ${mark.name}`, trustMarkSchema, {
    ...mark,
    size: "size" in mark ? mark.size : "md",
    logoMediaId: "logo" in mark && mark.logo ? mediaId(mark.logo) : undefined,
  }),
}));

