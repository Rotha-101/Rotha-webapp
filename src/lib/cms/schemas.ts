import { z } from "zod";

import { SECTION_IDS, type Href } from "@/content/types";
import { parseRichText, richTextLinks } from "@/lib/cms/rich-text";

// One set of rules for three callers: the admin server actions, the seed script
// (which proves today's src/content passes them) and the unit tests. Each rule
// restates an invariant that used to live only in a content-file comment.
// Pure — zod and SECTION_IDS only — so plain Node can load it.

// ---------------------------------------------------------------- primitives

const required = (label: string, max: number) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, { error: `${label} is required.` })
    .max(max, { error: `${label} must be ${max} characters or fewer.` });

const optional = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: `${label} must be ${max} characters or fewer.` })
    .optional()
    .transform((value) => (value ? value : undefined));

/** Checkbox semantics: an unchecked box posts nothing at all. */
export const checkbox = z.preprocess(
  (value) => value === true || value === "on" || value === "true",
  z.boolean(),
);

/** A list from a form. A list with no rows posts no field at all, so a
 *  missing value means "empty", not "invalid". */
export const list = <T extends z.ZodType>(arraySchema: T) =>
  z.preprocess((value) => (value === undefined ? [] : value), arraySchema);

export const uuid = (label: string) =>
  z.uuid({ error: `Choose ${label}.` });

const SECTION_ID_SET: ReadonlySet<string> = new Set(SECTION_IDS);
const MAILTO_RE = /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEL_RE = /^tel:\+\d{6,15}$/;

function isHttpsUrl(value: string): boolean {
  if (!value.startsWith("https://")) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.includes(".");
  } catch {
    return false;
  }
}

/**
 * The runtime twin of the Href type and of check-anchors Pass A: a "#hash" must
 * name a real section, a relative path must not be protocol-relative ("//"
 * would leave the site), and only https/mailto/tel schemes are accepted.
 */
export function isHref(value: string): value is Href {
  if (value.startsWith("#")) return SECTION_ID_SET.has(value.slice(1));
  if (value.startsWith("/")) {
    return !value.startsWith("//") && !/[\s\\]/.test(value);
  }
  if (value.startsWith("https://")) return isHttpsUrl(value);
  if (value.startsWith("mailto:")) return MAILTO_RE.test(value);
  if (value.startsWith("tel:")) return TEL_RE.test(value);
  return false;
}

const HREF_HINT = `Use #section (${SECTION_IDS.join(", ")}), a /path, https://…, mailto: or tel:+digits.`;

export const hrefSchema = required("Link", 500)
  .refine(isHref, { error: `Not a valid link. ${HREF_HINT}` })
  .transform((value) => value as Href);

function isHttpOrHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      (url.hostname.includes(".") || url.hostname === "localhost")
    );
  } catch {
    return false;
  }
}

/** Strict http(s) URL schema blocking javascript:, data:, vbscript:, file:. */
export const httpUrlSchema = (label: string) =>
  required(label, 500).refine(isHttpOrHttpsUrl, {
    error: `${label} must be a valid http:// or https:// URL.`,
  });

const safeSiteOrHttpsHref = (label: string, max = 300) =>
  required(label, max).refine(
    (v) =>
      (v.startsWith("/") && !v.startsWith("//") && !/[\s\\]/.test(v)) ||
      isHttpsUrl(v) ||
      MAILTO_RE.test(v) ||
      TEL_RE.test(v) ||
      (v.startsWith("#") && /^#[a-z0-9-]+$/i.test(v)),
    { error: `${label} must be a /path, #section, https:// URL, mailto:, or tel:.` },
  );

export const httpsUrlSchema = (label: string) =>
  required(label, 500)
    .refine(isHttpsUrl, { error: `${label} must be an https:// URL.` })
    .transform((value) => value as `https://${string}`);

export const linkItemSchema = z.object({
  label: required("Label", 60),
  href: hrefSchema,
});

export const isoMonthSchema = (label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, {
      error: `${label} must be a month like 2021-11.`,
    })
    .transform((value) => value as `${number}-${number}`);

// ------------------------------------------------------------ hero terminal

// Terminal rule (hero.ts): the typewriter clip is text-length × 1ch and never
// wraps, so a line over 32 cells clips on a 375px phone, and every character
// must occupy exactly one cell — no emoji, no East Asian wide glyphs.
export const TERMINAL_MAX = 32;
const WIDE_OR_EMOJI =
  /[\p{Extended_Pictographic}\u{FE0F}\u{1100}-\u{115F}\u{2E80}-\u{A4CF}\u{AC00}-\u{D7A3}\u{F900}-\u{FAFF}\u{FE30}-\u{FE4F}\u{FF00}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;

export const codePoints = (value: string) => [...value].length;

export const terminalLineSchema = z.object({
  kind: z.enum(["prompt", "result", "branch", "status"], {
    error: "Choose a line kind.",
  }),
  text: z
    .string()
    .trim()
    .min(1, { error: "Line text is required." })
    .refine((value) => codePoints(value) <= TERMINAL_MAX, {
      error: `Terminal lines are limited to ${TERMINAL_MAX} characters — longer lines clip on phones.`,
    })
    .refine((value) => !WIDE_OR_EMOJI.test(value), {
      error: "No emoji or wide characters — each character must fill one terminal cell.",
    }),
  cursor: checkbox.optional().transform((value) => (value ? true : undefined)),
});

export const terminalSchema = z.object({
  title: required("Terminal title", TERMINAL_MAX),
  lines: list(
    z
      .array(terminalLineSchema)
      .min(1, { error: "Add at least one terminal line." })
      .max(12, { error: "Keep the terminal to 12 lines or fewer." })
      .refine((lines) => lines.filter((line) => line.cursor).length <= 1, {
        error: "Only one line can show the blinking cursor.",
      }),
  ),
});

// --------------------------------------------------------------- list items

function uniqueStrings(label: string, max: number, itemMax: number, min = 0) {
  return list(
    z
      .array(required(label, itemMax))
      .min(min, { error: `Add at least ${min} ${label.toLowerCase()}.` })
      .max(max, { error: `${max} ${label.toLowerCase()} entries at most.` })
      .refine((items) => new Set(items.map((i) => i.toLowerCase())).size === items.length, {
        error: `${label} entries must be unique.`,
      }),
  );
}

export const projectSchema = z
  .object({
    name: required("Name", 60),
    domain: required("Domain", 100).regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i, {
      error: "Domain must look like example.com (no https://).",
    }),
    href: httpsUrlSchema("Project URL"),
    description: required("Description", 300),
    role: required("Role", 300),
    stack: uniqueStrings("Stack", 20, 40, 1),
    screenshotMediaId: uuid("a screenshot"),
    screenshotAlt: required("Screenshot alt text", 300),
    linkLabel: required("Link label", 60),
  })
  // work.ts: the card heading sits right under the screenshot, so an alt that
  // repeats the project name makes a screen reader say it twice.
  .refine(
    (p) => !p.screenshotAlt.toLowerCase().includes(p.name.toLowerCase()),
    {
      error: "Alt text must describe the screenshot without repeating the project name.",
      path: ["screenshotAlt"],
    },
  );

export const roleSchema = z
  .object({
    company: required("Company", 80),
    position: required("Position", 80),
    logoMediaId: uuid("a logo"),
    startMonth: isoMonthSchema("Start month"),
    endMonth: z.union([z.literal("present"), isoMonthSchema("End month")]),
    bullets: list(
      z
        .array(required("Bullet", 400))
        .min(1, { error: "Add at least one bullet." })
        .max(12, { error: "12 bullets at most." }),
    ),
    organizationSubtitle: optional("Organization subtitle", 120),
    stageTag: optional("Roadmap stage label", 120),
    learned: optional("What I learned (roadmap)", 400),
    achieved: optional("Key achieved outcome (roadmap)", 400),
    tags: list(z.array(z.string().trim().min(1))).optional().default([]),
    isActiveRole: checkbox,
  })
  .refine((r) => r.endMonth === "present" || r.endMonth >= r.startMonth, {
    error: "End month cannot be before the start month.",
    path: ["endMonth"],
  });

const avatarToneSchema = z.enum(["orange", "pink", "violet", "emerald"], {
  error: "Choose a colour.",
});

export const testimonialSchema = z.discriminatedUnion("avatarKind", [
  z.object({
    avatarKind: z.literal("photo"),
    name: required("Name", 80),
    title: required("Title", 120),
    // Verbatim: trimmed at the ends only. testimonials.ts — `does:)` and
    // `COMPLEX` are the author's and must never be corrected.
    quote: required("Quote", 600),
    avatarMediaId: uuid("a photo"),
  }),
  z.object({
    avatarKind: z.literal("initials"),
    name: required("Name", 80),
    title: required("Title", 120),
    quote: required("Quote", 600),
    initials: z
      .string()
      .trim()
      .regex(/^[A-Z]{1,3}$/, { error: "Initials are 1–3 capital letters." }),
    tone: avatarToneSchema,
  }),
]);

export const faqSchema = z.object({
  question: required("Question", 160),
  answer: required("Answer", 1000),
});

export const techGroupSchema = z.object({
  title: required("Title", 60),
  descriptor: required("Descriptor", 160),
});

export const techItemSchema = z.object({
  groupId: uuid("a group"),
  name: required("Name", 60),
  href: httpsUrlSchema("Link"),
  logoMediaId: uuid("a logo"),
});

export const trustMarkSchema = z.object({
  name: required("Name", 60),
  href: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || undefined)
    .refine((value) => value === undefined || isHttpsUrl(value), {
      error: "Link must be an https:// URL.",
    })
    .transform((value) => value as `https://${string}` | undefined),
  logoMediaId: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || undefined)
    .pipe(z.uuid({ error: "Choose a logo." }).optional()),
  size: z.enum(["sm", "md", "lg"], { error: "Choose a size." }),
});

// ---------------------------------------------------------- section headers

export const sectionHeaderSchema = z.object({
  eyebrow: required("Eyebrow", 40),
  heading: required("Heading", 120),
  subhead: optional("Subhead", 300),
});

// about.tsx: the About band ships no subhead — rendering one is a compile
// error there, so the editor never offers the field.
export const aboutHeaderSchema = sectionHeaderSchema.omit({ subhead: true });

// ------------------------------------------------------------ site settings

const socialSchema = z.object({
  label: required("Label", 40),
  href: httpsUrlSchema("Profile URL"),
  icon: z.enum(["github", "linkedin", "threads", "x"], {
    error: "Choose an icon.",
  }),
});

function isTimeZone(value: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

export const profileSchema = z.object({
  name: required("Name", 80),
  // site.ts: rendered verbatim into the OG image — a long one wraps.
  jobTitle: required("Job title", 40),
  wordmark: required("Wordmark", 40),
  tagline: required("Footer tagline", 160),
  locationLabel: required("Location label", 80),
  locality: required("City", 80),
  region: required("Region", 80),
  countryCode: z
    .string()
    .trim()
    .regex(/^[A-Z]{2}$/, { error: "Country code is two capital letters (IN, US…)." }),
  timeZone: required("Time zone", 60).refine(isTimeZone, {
    error: "Use an IANA time zone such as Asia/Kolkata.",
  }),
  email: z.email({ error: "Enter a valid email address." }),
  phoneLabel: required("Phone label", 40),
  phoneHref: z
    .string()
    .trim()
    .regex(TEL_RE, { error: "Phone link must be tel:+ followed by 6–15 digits." })
    .transform((value) => value as `tel:${string}`),
  availability: z.object({
    available: checkbox,
    label: required("Availability label", 60),
  }),
  social: list(
    z
      .array(socialSchema)
      .max(4, {
        error: "Four social links at most (GitHub, LinkedIn, Threads and X have icons).",
      })
      .refine((items) => new Set(items.map((i) => i.icon)).size === items.length, {
        error: "Each icon can be used once.",
      }),
  ),
});

export const seoSchema = z.object({
  title: required("Page title", 120),
  titleTemplate: required("Title template", 80).refine((v) => v.includes("%s"), {
    error: "The template must contain %s where the page title goes.",
  }),
  description: required("Description", 300),
  keywords: uniqueStrings("Keywords", 30, 60),
  ogTitle: required("Open Graph title", 120),
  ogDescription: required("Open Graph description", 300),
  twitterTitle: required("X title", 120),
  twitterDescription: required("X description", 300),
  // Optional — leave empty when there is no X account.
  twitterHandle: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || undefined)
    .refine((value) => value === undefined || /^@\w{1,15}$/.test(value), {
      error: "Handle must look like @name, or leave it empty.",
    })
    .transform((value) => value as `@${string}` | undefined),
  locale: z
    .string()
    .trim()
    .regex(/^[a-z]{2}_[A-Z]{2}$/, { error: "Locale must look like en_US." }),
});

export const heroSchema = z.object({
  eyebrow: required("Eyebrow", 80),
  headlineLead: required("Headline lead", 60),
  headlineClaim: required("Headline claim", 80),
  subhead: required("Subhead", 400),
  primary: linkItemSchema,
  secondary: linkItemSchema,
  location: required("Location", 80),
  portraitMediaId: uuid("a portrait"),
  // May be empty on purpose (hero.ts): the photo sits beside the name in the
  // <h1>, so describing it makes a screen reader say the name twice.
  portraitAlt: z.string().trim().max(200),
  terminal: terminalSchema,
});

const richParagraphSchema = required("Paragraph", 1500)
  .superRefine((value, ctx) => {
    for (const link of richTextLinks(value)) {
      if (!isHref(link.href)) {
        ctx.addIssue({
          code: "custom",
          message: `Link "${link.text}" points to "${link.href}". ${HREF_HINT}`,
        });
      }
    }
  })
  .transform(parseRichText);

export const aboutSchema = z.object({
  photoMediaId: uuid("a photo"),
  photoAlt: required("Photo alt text", 300),
  paragraphs: list(
    z
      .array(richParagraphSchema)
      .min(1, { error: "Add at least one paragraph." })
      .max(10, { error: "10 paragraphs at most." }),
  ),
  quickBitsLead: required("Quick bits lead", 80),
  quickBits: uniqueStrings("Quick bits", 12, 80),
  closing: required("Closing line", 300),
});

const contactLabelsSchema = z.object({
  label: required("Label", 40),
  copyLabel: required("Copy button label", 60),
  copiedLabel: required("Copied message", 40),
});

export const ctaSchema = z.object({
  eyebrow: required("Eyebrow", 40),
  heading: required("Heading", 120),
  subhead: required("Subhead", 300),
  primary: linkItemSchema,
  secondary: linkItemSchema,
  contactsLead: required("Contacts lead", 120),
  contacts: z.object({ email: contactLabelsSchema, phone: contactLabelsSchema }),
});

export const trustBarSchema = z.object({ intro: required("Intro", 120) });

const safeBackdrop = required("Backdrop path or URL", 400).refine(
  (v) => v.startsWith("/") || /^https:\/\/\S+$/i.test(v),
  { error: "Use a site path starting with / or an https:// URL." },
);

const hubHeaderSchema = z.object({
  eyebrow: required("Eyebrow (EN)", 60),
  eyebrowKm: optional("Eyebrow (KM)", 100),
  title: required("Title (EN)", 140),
  titleKm: optional("Title (KM)", 220),
  summary: required("Summary (EN)", 400),
  summaryKm: optional("Summary (KM)", 600),
});

export const appearanceSchema = z.object({
  heroFirstNameEn: required("First name (EN)", 40),
  heroLastNameEn: required("Last name (EN)", 40),
  heroFirstNameKm: required("First name (KM)", 60),
  heroLastNameKm: required("Last name (KM)", 60),
  cvLabel: required("CV button label", 40),
  cvHref: safeSiteOrHttpsHref("CV link or path", 200),
  ctaLabel: required("CTA button label", 40),
  ctaHref: safeSiteOrHttpsHref("CTA link", 200),
  sectionVisibility: z.object({
    work: checkbox,
    services: checkbox,
    about: checkbox,
    stack: checkbox,
    experience: checkbox,
    testimonials: checkbox,
    contact: checkbox,
  }),
  heroSlides: list(
    z
      .array(
        z.object({
          src: safeBackdrop,
          alt: required("Slide alt text", 240),
        }),
      )
      .min(1, { error: "Keep at least one hero slide." })
      .max(8, { error: "Maximum 8 slides." }),
  ),
  pageBackdrops: z.object({
    cta: safeBackdrop,
    articles: safeBackdrop,
    tutorials: safeBackdrop,
    news: safeBackdrop,
    resources: safeBackdrop,
    projects: safeBackdrop,
    research: safeBackdrop,
  }),
  hubHeaders: z
    .object({
      articles: hubHeaderSchema,
      tutorials: hubHeaderSchema,
      news: hubHeaderSchema,
      resources: hubHeaderSchema,
      projects: hubHeaderSchema,
      research: hubHeaderSchema,
    })
    .optional(),
});

// -------------------------------------------------------------------- users

export const PASSWORD_MIN = 12;

export const passwordSchema = z
  .string({ error: "Password is required." })
  .min(PASSWORD_MIN, { error: `Use at least ${PASSWORD_MIN} characters.` })
  .max(128, { error: "128 characters at most." });

const emailSchema = z
  .email({ error: "Enter a valid email address." })
  .transform((value) => value.trim().toLowerCase());

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().min(1, { error: "Enter your email." }),
  password: z.string().min(1, { error: "Enter your password." }),
});

export const userCreateSchema = z
  .object({
    name: required("Name", 80),
    email: emailSchema,
    role: z.enum(["admin", "editor"], { error: "Choose a role." }),
    password: passwordSchema,
  })
  .refine((u) => u.password.toLowerCase() !== u.email, {
    error: "The password cannot be the email address.",
    path: ["password"],
  });

export const userUpdateSchema = z.object({
  name: required("Name", 80),
  email: emailSchema,
  role: z.enum(["admin", "editor"], { error: "Choose a role." }),
  isActive: checkbox,
});

export const resetPasswordSchema = z.object({ password: passwordSchema });

export const accountSchema = z.object({
  name: required("Name", 80),
  email: emailSchema,
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, { error: "Enter your current password." }),
    newPassword: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((p) => p.newPassword === p.confirmPassword, {
    error: "The two new passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine((p) => p.newPassword !== p.currentPassword, {
    error: "Choose a password different from the current one.",
    path: ["newPassword"],
  });

export const mediaAltSchema = z.object({ alt: z.string().trim().max(300) });

// ---------------------------------------------------------------- knowledge platform

export const articleCategorySchema = z.object({
  name: required("Category name", 60),
  slug: required("Slug", 80),
  description: optional("Description", 300),
});

export const articleSchema = z.object({
  title: required("Title", 160),
  slug: required("Slug", 180),
  summary: required("Summary", 350),
  content: z.string().min(1, { error: "Content is required." }),
  coverMediaId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  categoryId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  tags: list(z.array(z.string().trim().min(1))),
  readingTimeMinutes: z.coerce.number().int().min(1).max(180).default(5),
  featured: checkbox,
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});

export const techNewsSchema = z.object({
  title: required("News title", 180),
  slug: required("Slug", 200),
  summary: required("Summary", 400),
  content: z.string().min(1, { error: "Content is required." }),
  coverMediaId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  category: required("Category", 60),
  sourceName: optional("Source name", 100),
  sourceUrl: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || isHttpOrHttpsUrl(v), {
      error: "Source URL must be a valid http:// or https:// URL.",
    }),
  isCuratedSummary: checkbox,
  featured: checkbox,
  status: z.enum(["draft", "published", "archived"]).default("published"),
});

export const tutorialSchema = z.object({
  title: required("Title", 160),
  slug: required("Slug", 160),
  description: required("Description", 500),
  category: required("Group / Category", 80),
  icon: required("Icon", 40).default("code"),
  coverMediaId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  coverUrl: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || /^https:\/\/\S+$/i.test(v), {
      error: "Cover URL must start with https:// or leave blank.",
    }),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  status: z.enum(["draft", "published", "archived"]).default("published"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const tutorialChapterSchema = z.object({
  tutorialId: z.string().uuid(),
  code: optional("Code (e.g. 01)", 16),
  title: required("Chapter title", 160),
  titleKm: optional("Khmer title", 220),
  kicker: optional("Kicker / tag", 160),
  description: optional("Description", 400),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const tutorialLessonSchema = z.object({
  chapterId: z.string().uuid(),
  title: required("Lesson / chapter title", 200),
  titleKm: optional("Khmer title", 260),
  slug: required("Slug", 160),
  content: z.string().min(1, { error: "Content is required." }),
  contentFormat: z.enum(["markdown", "html"]).default("markdown"),
  readingMinutes: z.coerce.number().int().min(1).max(300).default(10),
  codeSnippet: z.string().optional().default(""),
  language: required("Language", 30).default("python"),
  expectedOutput: z.string().optional().default(""),
  isInteractive: checkbox,
  status: z.enum(["draft", "published", "archived"]).default("published"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const capabilitySchema = z.object({
  slug: required("Slug", 80),
  title: required("Title (EN)", 120),
  titleKm: optional("Title (KM)", 160),
  body: required("Description (EN)", 450),
  bodyKm: optional("Description (KM)", 600),
  icon: z.enum(["activity", "trending-up", "layers", "database", "shield", "cpu", "code"]).default("layers"),
  href: safeSiteOrHttpsHref("Link", 160).default("#services"),
  isVisible: checkbox,
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const courseSchema = z.object({
  title: required("Course title", 140),
  slug: required("Slug", 160),
  description: required("Description", 500),
  coverMediaId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  instructorName: required("Instructor name", 80).default("Chea Rotha"),
  instructorTitle: required("Instructor title", 100).default("Data Scientist & ML Engineer"),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("intermediate"),
  estimatedDuration: required("Estimated duration", 40).default("2 hours"),
  prerequisites: list(z.array(z.string().trim().min(1))),
  objectives: list(z.array(z.string().trim().min(1))),
  category: required("Category", 60).default("Machine Learning"),
  featured: checkbox,
  status: z.enum(["draft", "published", "archived"]).default("published"),
});

export const courseChapterSchema = z.object({
  courseId: z.string().uuid(),
  title: required("Chapter title", 120),
  description: optional("Description", 300),
});

export const courseLessonSchema = z.object({
  chapterId: z.string().uuid(),
  title: required("Lesson title", 140),
  slug: required("Slug", 160),
  content: z.string().min(1, { error: "Content is required." }),
  videoUrl: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .nullable()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || isHttpOrHttpsUrl(v), {
      error: "Video URL must be a valid http:// or https:// URL.",
    }),
  durationMinutes: z.coerce.number().int().min(1).max(240).default(10),
  codeSnippet: z.string().optional().default(""),
  language: required("Language", 30).default("python"),
  exercisePrompt: z.string().optional().default(""),
  status: z.enum(["draft", "published", "archived"]).default("published"),
});

export const learningResourceSchema = z.object({
  title: required("Title", 140),
  description: required("Description", 400),
  category: z.enum(["book", "cheatsheet", "dataset", "tool", "documentation"]).default("cheatsheet"),
  url: httpUrlSchema("Resource URL"),
  mediaId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  isFree: checkbox,
});

export const newsletterSubscriberSchema = z.object({
  email: emailSchema,
  source: z.string().optional().default("website"),
});

export const commentSchema = z.object({
  targetType: z.enum(["article", "lesson"]),
  targetId: z.string().min(1),
  authorName: required("Name", 80),
  authorEmail: emailSchema,
  content: required("Comment", 1000),
});

export const researchPaperSchema = z.object({
  title: required("Paper title", 220),
  subtitle: optional("Subtitle", 250),
  slug: required("Slug", 240),
  category: required("Category", 80),
  authors: list(z.array(z.string().trim().min(1))),
  affiliations: list(z.array(z.string().trim().min(1))),
  publicationVenue: optional("Publication venue", 180),
  doi: optional("DOI", 100),
  abstract: z.string().min(10, { error: "Abstract must be at least 10 characters." }),
  content: z.string().min(10, { error: "Research content is required." }),
  pdfUrl: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v ? v : null))
    .refine(
      (v) =>
        v === null ||
        (v.startsWith("/") && !v.startsWith("//") && !/[\s\\]/.test(v)) ||
        isHttpOrHttpsUrl(v),
      { error: "PDF URL must be a /path or a valid http(s):// URL." },
    ),
  coverMediaId: z.string().uuid().optional().nullable().transform((v) => (v ? v : null)),
  citationBibtex: z.string().optional().nullable().transform((v) => (v ? v : null)),
  keywords: list(z.array(z.string().trim().min(1))),
  readingTimeMinutes: z.coerce.number().int().min(1).max(300).default(15),
  featured: checkbox,
  status: z.enum(["draft", "published", "archived"]).default("published"),
});
