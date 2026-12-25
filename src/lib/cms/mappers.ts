import { FAQ } from "@/content/faq";
import { FOOTER } from "@/content/footer";
import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import type {
  AboutContent,
  CtaContent,
  ExperienceContent,
  FaqContent,
  FooterContent,
  HeroContent,
  ImageAsset,
  LinkItem,
  SiteContent,
  TechContent,
  TestimonialsContent,
  TrustBarContent,
  WorkContent,
} from "@/content/types";
import { resolveAppearance } from "@/lib/cms/appearance";
import type { SiteAppearanceSettings } from "@/lib/cms/settings-types";
import type { IsoMonth, IsoMonthOrPresent } from "@/lib/duration";
import type {
  ExperienceRoleRow,
  FaqItemRow,
  MediaRow,
  ProjectRow,
  SiteSettingsRow,
  TechGroupRow,
  TechItemRow,
  TestimonialRow,
  TrustMarkRow,
} from "@/lib/db/schema";

// Database rows → the exact content types the sections and cards already
// render. Code-owned copy (nav, footer section links, 404/error pages, the
// wave, the canonical URL…) still comes from src/content and is merged here,
// so every component keeps reading one complete object.

export interface ContentRows {
  readonly settings: SiteSettingsRow;
  readonly media: readonly MediaRow[];
  readonly projects: readonly ProjectRow[];
  readonly roles: readonly ExperienceRoleRow[];
  readonly testimonials: readonly TestimonialRow[];
  readonly faqs: readonly FaqItemRow[];
  readonly techGroups: readonly TechGroupRow[];
  readonly techItems: readonly TechItemRow[];
  readonly trustMarks: readonly TrustMarkRow[];
}

export interface SiteData {
  readonly site: SiteContent;
  readonly hero: HeroContent;
  readonly trustBar: TrustBarContent;
  readonly work: WorkContent;
  readonly about: AboutContent;
  readonly tech: TechContent;
  readonly experience: ExperienceContent;
  readonly testimonials: TestimonialsContent;
  readonly faq: FaqContent;
  readonly cta: CtaContent;
  readonly footer: FooterContent;
  readonly appearance: SiteAppearanceSettings;
  /** ISO string — unstable_cache round-trips through JSON, so never a Date. */
  readonly lastModified: string;
}

export function toImageAsset(
  media: Pick<MediaRow, "url" | "width" | "height" | "blurDataUrl">,
): ImageAsset {
  return media.blurDataUrl
    ? { src: media.url, width: media.width, height: media.height, blurDataURL: media.blurDataUrl }
    : { src: media.url, width: media.width, height: media.height };
}

export function buildSiteData(rows: ContentRows): SiteData {
  const { settings } = rows;
  const mediaById = new Map(rows.media.map((m) => [m.id, m]));
  const asset = (id: string | null): ImageAsset | undefined => {
    const media = id ? mediaById.get(id) : undefined;
    return media ? toImageAsset(media) : undefined;
  };
  const requiredAsset = (id: string, what: string): ImageAsset => {
    const found = asset(id);
    if (!found) throw new Error(`cms: ${what} references missing media ${id}`);
    return found;
  };

  const { profile, seo, hero, about, cta, sectionHeaders } = settings;
  const emailHref = `mailto:${profile.email}` as const;

  const site: SiteContent = {
    ...SITE,
    wordmark: profile.wordmark,
    name: profile.name,
    jobTitle: profile.jobTitle,
    title: seo.title,
    titleTemplate: seo.titleTemplate,
    description: seo.description,
    keywords: seo.keywords,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
    twitterTitle: seo.twitterTitle,
    twitterDescription: seo.twitterDescription,
    twitterHandle: seo.twitterHandle,
    locale: seo.locale,
    locationLabel: profile.locationLabel,
    locality: profile.locality,
    region: profile.region,
    countryCode: profile.countryCode,
    timeZone: profile.timeZone,
    email: profile.email,
    emailHref,
    phoneLabel: profile.phoneLabel,
    phoneHref: profile.phoneHref,
    availability: profile.availability,
    social: profile.social,
  };

  const footer: FooterContent = {
    ...FOOTER,
    brand: {
      wordmark: profile.wordmark,
      tagline: profile.tagline,
      location: profile.locationLabel,
    },
    // Connect is rebuilt from the profile so email, phone and socials have a
    // single source. Sections and Resources stay code-owned: they carry the
    // literal #ids check-anchors verifies.
    columns: FOOTER.columns.map((column) =>
      column.id === "connect"
        ? {
            ...column,
            links: [
              { label: "Email", href: emailHref },
              { label: "Phone", href: profile.phoneHref },
              ...profile.social.map((s): LinkItem => ({ label: s.label, href: s.href })),
            ],
          }
        : column,
    ),
    copyright: { ...FOOTER.copyright, owner: profile.name },
  };

  const timestamps = [
    settings.updatedAt,
    ...rows.media.map((r) => r.updatedAt),
    ...rows.projects.map((r) => r.updatedAt),
    ...rows.roles.map((r) => r.updatedAt),
    ...rows.testimonials.map((r) => r.updatedAt),
    ...rows.faqs.map((r) => r.updatedAt),
    ...rows.techGroups.map((r) => r.updatedAt),
    ...rows.techItems.map((r) => r.updatedAt),
    ...rows.trustMarks.map((r) => r.updatedAt),
  ].map((d) => new Date(d).getTime());

  return {
    site,
    hero: {
      id: "hero",
      eyebrow: hero.eyebrow,
      headlineLead: hero.headlineLead,
      wave: HERO.wave,
      headlineClaim: hero.headlineClaim,
      subhead: hero.subhead,
      primary: hero.primary,
      secondary: hero.secondary,
      location: hero.location,
      portrait: {
        src: requiredAsset(settings.heroPortraitMediaId, "hero portrait"),
        alt: hero.portraitAlt,
      },
      terminal: hero.terminal,
    },
    trustBar: {
      intro: settings.trustBar.intro,
      marks: rows.trustMarks.map((m) => ({
        name: m.name,
        ...(m.href ? { href: m.href as `https://${string}` } : {}),
        ...(m.logoMediaId ? { logo: asset(m.logoMediaId) } : {}),
        size: m.size,
      })),
    },
    work: {
      header: { id: "work", ...sectionHeaders.work },
      projects: rows.projects.map((p) => ({
        id: p.id,
        name: p.name,
        domain: p.domain,
        href: p.href as `https://${string}`,
        featured: p.featured,
        description: p.description,
        role: p.role,
        stack: p.stack,
        screenshot: {
          src: requiredAsset(p.screenshotMediaId, `project ${p.name}`),
          alt: p.screenshotAlt,
        },
        linkLabel: p.linkLabel,
      })),
    },
    about: {
      header: { id: "about", eyebrow: sectionHeaders.about.eyebrow, heading: sectionHeaders.about.heading },
      photo: {
        src: requiredAsset(settings.aboutPhotoMediaId, "about photo"),
        alt: about.photoAlt,
      },
      paragraphs: about.paragraphs,
      quickBitsLead: about.quickBitsLead,
      quickBits: about.quickBits,
      closing: about.closing,
    },
    tech: {
      header: { id: "stack", ...sectionHeaders.stack },
      groups: rows.techGroups.map((g) => ({
        id: g.id,
        title: g.title,
        descriptor: g.descriptor,
        items: rows.techItems
          .filter((item) => item.groupId === g.id)
          .map((item) => ({
            name: item.name,
            href: item.href as `https://${string}`,
            logo: requiredAsset(item.logoMediaId, `tech item ${item.name}`),
          })),
      })),
    },
    experience: {
      header: { id: "experience", ...sectionHeaders.experience },
      roles: rows.roles.map((r) => ({
        id: r.id,
        company: r.company,
        position: r.position,
        logo: requiredAsset(r.logoMediaId, `role ${r.company}`),
        startISO: r.startMonth as IsoMonth,
        endISO: r.endMonth as IsoMonthOrPresent,
        bullets: r.bullets,
      })),
    },
    testimonials: {
      header: { id: "testimonials", ...sectionHeaders.testimonials },
      items: rows.testimonials.map((t) => ({
        id: t.id,
        name: t.name,
        title: t.title,
        quote: t.quote,
        // Photo avatars always render alt="" (the name is adjacent text).
        avatar:
          t.avatarMediaId && asset(t.avatarMediaId)
            ? { src: requiredAsset(t.avatarMediaId, `testimonial ${t.name}`), alt: "" }
            : { initials: t.initials ?? "?", tone: t.tone ?? "violet" },
      })),
    },
    faq: {
      header: { id: "faq", ...sectionHeaders.faq },
      groupName: FAQ.groupName,
      items: rows.faqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer })),
    },
    cta: {
      id: "contact",
      eyebrow: cta.eyebrow,
      heading: cta.heading,
      subhead: cta.subhead,
      primary: cta.primary,
      secondary: cta.secondary,
      contactsLead: cta.contactsLead,
      contacts: [
        { id: "email", value: profile.email, href: emailHref, ...cta.contacts.email },
        { id: "phone", value: profile.phoneLabel, href: profile.phoneHref, ...cta.contacts.phone },
      ],
    },
    footer,
    appearance: resolveAppearance(settings.appearance),
    lastModified: new Date(Math.max(...timestamps)).toISOString(),
  };
}
