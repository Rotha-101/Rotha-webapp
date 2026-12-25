import type {
  Availability,
  LinkItem,
  RichParagraph,
  SocialLink,
  TerminalLine,
} from "@/content/types";

// The shapes stored in site_settings' JSONB columns. Images are NOT in here —
// the hero portrait and about photo are real foreign-key columns, so the
// database itself refuses to delete a media row they still point at.

export interface ProfileSettings {
  readonly name: string;
  readonly jobTitle: string;
  readonly wordmark: string;
  readonly tagline: string;
  readonly locationLabel: string;
  readonly locality: string;
  readonly region: string;
  readonly countryCode: string;
  readonly timeZone: string;
  readonly email: string;
  readonly phoneLabel: string;
  readonly phoneHref: `tel:${string}`;
  readonly availability: Availability;
  readonly social: readonly SocialLink[];
}

export interface SeoSettings {
  readonly title: string;
  readonly titleTemplate: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly ogTitle: string;
  readonly ogDescription: string;
  readonly twitterTitle: string;
  readonly twitterDescription: string;
  readonly twitterHandle?: `@${string}`;
  readonly locale: string;
}

export interface HeroSettings {
  readonly eyebrow: string;
  readonly headlineLead: string;
  readonly headlineClaim: string;
  readonly subhead: string;
  readonly primary: LinkItem;
  readonly secondary: LinkItem;
  readonly location: string;
  readonly portraitAlt: string;
  readonly terminal: {
    readonly title: string;
    readonly lines: readonly TerminalLine[];
  };
}

export interface AboutSettings {
  readonly paragraphs: readonly RichParagraph[];
  readonly quickBitsLead: string;
  readonly quickBits: readonly string[];
  readonly closing: string;
  readonly photoAlt: string;
}

// Contact rows are fixed kinds: cta-band.tsx picks each row's icon by id, and
// the row values come from the profile so email/phone have one source.
export type ContactKind = "email" | "phone";

export interface ContactLabels {
  readonly label: string;
  readonly copyLabel: string;
  readonly copiedLabel: string;
}

export interface CtaSettings {
  readonly eyebrow: string;
  readonly heading: string;
  readonly subhead: string;
  readonly primary: LinkItem;
  readonly secondary: LinkItem;
  readonly contactsLead: string;
  readonly contacts: Readonly<Record<ContactKind, ContactLabels>>;
}

export interface TrustBarSettings {
  readonly intro: string;
}

export interface SectionHeaderSettings {
  readonly eyebrow: string;
  readonly heading: string;
  readonly subhead?: string;
}

// Services (#services) is not here: capabilities stay code-owned in v1.
export const EDITABLE_SECTIONS = [
  "work",
  "about",
  "stack",
  "experience",
  "testimonials",
  "faq",
] as const;

export type EditableSection = (typeof EDITABLE_SECTIONS)[number];

export type SectionHeadersSettings = Readonly<
  Record<EditableSection, SectionHeaderSettings>
>;

export interface SectionVisibilitySettings {
  readonly work: boolean;
  readonly services: boolean;
  readonly about: boolean;
  readonly stack: boolean;
  readonly experience: boolean;
  readonly testimonials: boolean;
  readonly contact: boolean;
}

export interface HeroSlideSetting {
  readonly src: string;
  readonly alt: string;
}

export interface PageBackdropsSettings {
  readonly cta: string;
  readonly articles: string;
  readonly tutorials: string;
  readonly news: string;
  readonly resources: string;
  readonly projects: string;
  readonly research: string;
}

export interface HubHeaderSetting {
  readonly eyebrow: string;
  readonly eyebrowKm?: string;
  readonly title: string;
  readonly titleKm?: string;
  readonly summary: string;
  readonly summaryKm?: string;
}

export interface HubHeadersSettings {
  readonly articles: HubHeaderSetting;
  readonly tutorials: HubHeaderSetting;
  readonly news: HubHeaderSetting;
  readonly resources: HubHeaderSetting;
  readonly projects: HubHeaderSetting;
  readonly research: HubHeaderSetting;
}

export interface SiteAppearanceSettings {
  readonly heroFirstNameEn: string;
  readonly heroLastNameEn: string;
  readonly heroFirstNameKm: string;
  readonly heroLastNameKm: string;
  readonly cvLabel: string;
  readonly cvHref: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly sectionVisibility: SectionVisibilitySettings;
  readonly heroSlides: readonly HeroSlideSetting[];
  readonly pageBackdrops: PageBackdropsSettings;
  readonly hubHeaders?: HubHeadersSettings;
}
