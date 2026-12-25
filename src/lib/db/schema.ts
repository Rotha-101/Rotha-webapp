import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";

import type {
  AboutSettings,
  CtaSettings,
  HeroSettings,
  ProfileSettings,
  SectionHeadersSettings,
  SeoSettings,
  SiteAppearanceSettings,
  TrustBarSettings,
} from "@/lib/cms/settings-types";

// Pure on purpose: only drizzle and type-only imports, so the seed and
// create-admin scripts can load this file under plain Node type stripping.

export const userRole = pgEnum("user_role", ["admin", "editor"]);
export const avatarTone = pgEnum("avatar_tone", [
  "orange",
  "pink",
  "violet",
  "emerald",
]);
export const trustMarkSize = pgEnum("trust_mark_size", ["sm", "md", "lg"]);
export const storageKind = pgEnum("storage_kind", ["r2", "blob", "local"]);
export const contentStatus = pgEnum("content_status", ["draft", "published", "archived"]);
export const difficultyLevel = pgEnum("difficulty_level", ["beginner", "intermediate", "advanced"]);
export const resourceCategory = pgEnum("resource_category", ["book", "cheatsheet", "dataset", "tool", "documentation"]);
export const commentStatus = pgEnum("comment_status", ["pending", "approved", "rejected"]);

const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
// Also the optimistic-concurrency token: an edit form posts back the value it
// was opened with, and the UPDATE only matches if nobody saved in between.
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();
const updatedBy = () =>
  uuid("updated_by").references((): AnyPgColumn => users.id, {
    onDelete: "set null",
  });
const sortOrder = () => integer("sort_order").notNull().default(0);
// RESTRICT, never cascade: deleting an image must not silently delete the
// project that shows it. The media library checks usage first; this is the
// database-level backstop.
const mediaRef = (name: string) =>
  uuid(name).references((): AnyPgColumn => media.id, { onDelete: "restrict" });

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  // Always stored lower-cased by the mutation layer.
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: userRole("role").notNull().default("editor"),
  passwordHash: text("password_hash").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const sessions = pgTable(
  "sessions",
  {
    // SHA-256 hex of the cookie token. The raw token is never stored, so a
    // database leak does not hand out live sessions.
    id: text("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ip: text("ip"),
    userAgent: text("user_agent"),
    createdAt: createdAt(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const loginAttempts = pgTable(
  "login_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    emailLower: text("email_lower").notNull(),
    ip: text("ip"),
    success: boolean("success").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    index("login_attempts_email_idx").on(t.emailLower, t.createdAt),
    index("login_attempts_ip_idx").on(t.ip, t.createdAt),
  ],
);

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  storage: storageKind("storage").notNull(),
  // Always server-generated (media/<yyyy>/<uuid>.<ext>); never from the client.
  key: text("key").notNull().unique(),
  url: text("url").notNull(),
  originalFilename: text("original_filename").notNull(),
  mime: text("mime").notNull(),
  bytes: integer("bytes").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
  // Null for SVG: next/image serves SVG unoptimized and never blurs it.
  blurDataUrl: text("blur_data_url"),
  // Only a suggestion that pre-fills the alt field when the image is picked.
  // Alt text belongs to each usage — the same photo is decorative in one place
  // and informative in another.
  alt: text("alt").notNull().default(""),
  createdBy: uuid("created_by").references((): AnyPgColumn => users.id, {
    onDelete: "set null",
  }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const siteSettings = pgTable(
  "site_settings",
  {
    id: smallint("id").primaryKey().default(1),
    profile: jsonb("profile").$type<ProfileSettings>().notNull(),
    seo: jsonb("seo").$type<SeoSettings>().notNull(),
    hero: jsonb("hero").$type<HeroSettings>().notNull(),
    about: jsonb("about").$type<AboutSettings>().notNull(),
    cta: jsonb("cta").$type<CtaSettings>().notNull(),
    trustBar: jsonb("trust_bar").$type<TrustBarSettings>().notNull(),
    sectionHeaders: jsonb("section_headers")
      .$type<SectionHeadersSettings>()
      .notNull(),
    appearance: jsonb("appearance").$type<SiteAppearanceSettings>(),
    heroPortraitMediaId: mediaRef("hero_portrait_media_id").notNull(),
    aboutPhotoMediaId: mediaRef("about_photo_media_id").notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [check("site_settings_singleton", sql`${t.id} = 1`)],
);

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    domain: text("domain").notNull(),
    href: text("href").notNull(),
    featured: boolean("featured").notNull().default(false),
    description: text("description").notNull(),
    role: text("role").notNull(),
    stack: text("stack").array().notNull(),
    screenshotMediaId: mediaRef("screenshot_media_id").notNull(),
    screenshotAlt: text("screenshot_alt").notNull(),
    linkLabel: text("link_label").notNull(),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  // At most one featured row, enforced by the database. "At least one" is the
  // mutation layer's job: there is no un-feature action, and deleting the
  // featured project is refused.
  (t) => [
    uniqueIndex("projects_one_featured")
      .on(t.featured)
      .where(sql`${t.featured}`),
  ],
);

const ISO_MONTH = "^[0-9]{4}-(0[1-9]|1[0-2])$";

export const experienceRoles = pgTable(
  "experience_roles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    company: text("company").notNull(),
    position: text("position").notNull(),
    logoMediaId: mediaRef("logo_media_id").notNull(),
    startMonth: text("start_month").notNull(),
    endMonth: text("end_month").notNull(),
    bullets: text("bullets").array().notNull(),
    organizationSubtitle: text("organization_subtitle"),
    stageTag: text("stage_tag"),
    learned: text("learned"),
    achieved: text("achieved"),
    tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
    isActiveRole: boolean("is_active_role").notNull().default(false),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    check(
      "experience_start_month",
      sql`${t.startMonth} ~ ${sql.raw(`'${ISO_MONTH}'`)}`,
    ),
    check(
      "experience_end_month",
      sql`${t.endMonth} = 'present' OR ${t.endMonth} ~ ${sql.raw(`'${ISO_MONTH}'`)}`,
    ),
  ],
);

export const testimonials = pgTable(
  "testimonials",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    title: text("title").notNull(),
    quote: text("quote").notNull(),
    avatarMediaId: mediaRef("avatar_media_id"),
    initials: text("initials"),
    tone: avatarTone("tone"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  // A photo, or initials on a coloured circle — never neither.
  (t) => [
    check(
      "testimonials_avatar",
      sql`${t.avatarMediaId} IS NOT NULL OR (${t.initials} IS NOT NULL AND ${t.tone} IS NOT NULL)`,
    ),
  ],
);

export const faqItems = pgTable("faq_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const techGroups = pgTable("tech_groups", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  descriptor: text("descriptor").notNull(),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const techItems = pgTable(
  "tech_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    groupId: uuid("group_id")
      .notNull()
      .references(() => techGroups.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    href: text("href").notNull(),
    logoMediaId: mediaRef("logo_media_id").notNull(),
    // Scoped to the group: reordering moves an item within its group only.
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("tech_items_group_idx").on(t.groupId, t.sortOrder)],
);

export const trustMarks = pgTable("trust_marks", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  href: text("href"),
  logoMediaId: mediaRef("logo_media_id"),
  size: trustMarkSize("size").notNull().default("md"),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references((): AnyPgColumn => users.id, {
      onDelete: "set null",
    }),
    userName: text("user_name").notNull(),
    action: text("action").notNull(),
    module: text("module").notNull(),
    recordId: text("record_id"),
    changeSummary: text("change_summary").notNull(),
    details: jsonb("details").$type<Record<string, unknown>>(),
    ip: text("ip"),
    userAgent: text("user_agent"),
    status: text("status").notNull().default("SUCCESS"),
    createdAt: createdAt(),
  },
  (t) => [
    index("audit_logs_created_at_idx").on(t.createdAt),
    index("audit_logs_module_idx").on(t.module),
    index("audit_logs_user_idx").on(t.userId),
  ],
);

// 1. Article Categories
export const articleCategories = pgTable("article_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

// 2. Articles (Knowledge Hub)
export const articles = pgTable(
  "articles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    summary: text("summary").notNull(),
    content: text("content").notNull(),
    coverMediaId: mediaRef("cover_media_id"),
    categoryId: uuid("category_id").references((): AnyPgColumn => articleCategories.id, { onDelete: "set null" }),
    tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
    authorId: uuid("author_id").references((): AnyPgColumn => users.id, { onDelete: "set null" }),
    readingTimeMinutes: integer("reading_time_minutes").notNull().default(5),
    featured: boolean("featured").notNull().default(false),
    status: contentStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    viewCount: integer("view_count").notNull().default(0),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("articles_slug_idx").on(t.slug),
    index("articles_status_idx").on(t.status),
    index("articles_published_at_idx").on(t.publishedAt),
  ],
);

// 3. Technology News & Insights
export const techNews = pgTable(
  "tech_news",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    summary: text("summary").notNull(),
    content: text("content").notNull(),
    coverMediaId: mediaRef("cover_media_id"),
    category: text("category").notNull(),
    sourceName: text("source_name"),
    sourceUrl: text("source_url"),
    isCuratedSummary: boolean("is_curated_summary").notNull().default(true),
    featured: boolean("featured").notNull().default(false),
    status: contentStatus("status").notNull().default("published"),
    publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("tech_news_slug_idx").on(t.slug),
    index("tech_news_category_idx").on(t.category),
  ],
);

// 4. Interactive Tutorials (W3Schools / Handbook style)
export const tutorials = pgTable(
  "tutorials",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    icon: text("icon").notNull().default("code"),
    coverMediaId: mediaRef("cover_media_id"),
    coverUrl: text("cover_url"),
    difficulty: difficultyLevel("difficulty").notNull().default("beginner"),
    status: contentStatus("status").notNull().default("published"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("tutorials_slug_idx").on(t.slug)],
);

export const tutorialChapters = pgTable(
  "tutorial_chapters",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tutorialId: uuid("tutorial_id")
      .notNull()
      .references(() => tutorials.id, { onDelete: "cascade" }),
    code: text("code"),
    title: text("title").notNull(),
    titleKm: text("title_km"),
    kicker: text("kicker"),
    description: text("description"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("tutorial_chapters_tutorial_idx").on(t.tutorialId, t.sortOrder)],
);

export const tutorialLessons = pgTable(
  "tutorial_lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chapterId: uuid("chapter_id")
      .notNull()
      .references(() => tutorialChapters.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    titleKm: text("title_km"),
    slug: text("slug").notNull(),
    content: text("content").notNull(),
    contentFormat: text("content_format").notNull().default("markdown"),
    readingMinutes: integer("reading_minutes").notNull().default(10),
    svgCount: integer("svg_count").notNull().default(0),
    mermaidCount: integer("mermaid_count").notNull().default(0),
    outline: jsonb("outline")
      .$type<{ id: string; title: string }[]>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    codeSnippet: text("code_snippet"),
    language: text("language").notNull().default("python"),
    expectedOutput: text("expected_output"),
    isInteractive: boolean("is_interactive").notNull().default(true),
    quiz: jsonb("quiz").$type<{
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    }[]>(),
    sortOrder: sortOrder(),
    status: contentStatus("status").notNull().default("published"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("tutorial_lessons_chapter_idx").on(t.chapterId, t.sortOrder),
    uniqueIndex("tutorial_lessons_chapter_slug_idx").on(t.chapterId, t.slug),
  ],
);

// 10. Services / Capabilities (feeds #services and Hero teasers)
export const capabilities = pgTable("capabilities", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  titleKm: text("title_km"),
  body: text("body").notNull(),
  bodyKm: text("body_km"),
  icon: text("icon").notNull().default("layers"),
  href: text("href").notNull().default("#services"),
  isVisible: boolean("is_visible").notNull().default(true),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

// 5. Short Courses / Mini LMS
export const courses = pgTable(
  "courses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    coverMediaId: mediaRef("cover_media_id"),
    instructorName: text("instructor_name").notNull().default("Chea Rotha"),
    instructorTitle: text("instructor_title").notNull().default("Data Scientist & ML Engineer"),
    difficulty: difficultyLevel("difficulty").notNull().default("intermediate"),
    estimatedDuration: text("estimated_duration").notNull().default("2 hours"),
    prerequisites: text("prerequisites").array().notNull().default(sql`'{}'::text[]`),
    objectives: text("objectives").array().notNull().default(sql`'{}'::text[]`),
    category: text("category").notNull().default("Machine Learning"),
    featured: boolean("featured").notNull().default(false),
    status: contentStatus("status").notNull().default("published"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("courses_slug_idx").on(t.slug)],
);

export const courseChapters = pgTable(
  "course_chapters",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    description: text("description"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("course_chapters_course_idx").on(t.courseId, t.sortOrder)],
);

export const courseLessons = pgTable(
  "course_lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chapterId: uuid("chapter_id")
      .notNull()
      .references(() => courseChapters.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    content: text("content").notNull(),
    videoUrl: text("video_url"),
    durationMinutes: integer("duration_minutes").notNull().default(10),
    codeSnippet: text("code_snippet"),
    language: text("language").notNull().default("python"),
    exercisePrompt: text("exercise_prompt"),
    quiz: jsonb("quiz").$type<{
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    }[]>(),
    sortOrder: sortOrder(),
    status: contentStatus("status").notNull().default("published"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("course_lessons_chapter_idx").on(t.chapterId, t.sortOrder),
    uniqueIndex("course_lessons_chapter_slug_idx").on(t.chapterId, t.slug),
  ],
);

export const courseEnrollments = pgTable(
  "course_enrollments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    courseId: uuid("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    userId: uuid("user_id").references((): AnyPgColumn => users.id, { onDelete: "set null" }),
    guestToken: text("guest_token"),
    progressPercent: integer("progress_percent").notNull().default(0),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index("course_enrollments_course_idx").on(t.courseId),
    index("course_enrollments_user_idx").on(t.userId),
    index("course_enrollments_guest_idx").on(t.guestToken),
  ],
);

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    enrollmentId: uuid("enrollment_id")
      .notNull()
      .references(() => courseEnrollments.id, { onDelete: "cascade" }),
    lessonId: uuid("lesson_id").notNull(),
    completed: boolean("completed").notNull().default(true),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("lesson_progress_enrollment_lesson_idx").on(t.enrollmentId, t.lessonId),
  ],
);

// 6. Learning Resources
export const learningResources = pgTable("learning_resources", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: resourceCategory("category").notNull().default("cheatsheet"),
  url: text("url").notNull(),
  mediaId: mediaRef("media_id"),
  isFree: boolean("is_free").notNull().default(true),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

// 7. Community & Newsletter
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  isActive: boolean("is_active").notNull().default(true),
  source: text("source").notNull().default("website"),
  createdAt: createdAt(),
});

export const comments = pgTable(
  "comments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id").notNull(),
    authorName: text("author_name").notNull(),
    authorEmail: text("author_email").notNull(),
    content: text("content").notNull(),
    status: commentStatus("status").notNull().default("approved"),
    createdAt: createdAt(),
  },
  (t) => [
    index("comments_target_idx").on(t.targetType, t.targetId),
    index("comments_status_idx").on(t.status),
  ],
);

// 9. Academic & Technical Research Publications
export const researchPapers = pgTable(
  "research_papers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    slug: text("slug").notNull().unique(),
    category: text("category").notNull(),
    authors: text("authors").array().notNull(),
    affiliations: text("affiliations").array().notNull(),
    publicationVenue: text("publication_venue"),
    doi: text("doi"),
    abstract: text("abstract").notNull(),
    content: text("content").notNull(),
    pdfUrl: text("pdf_url"),
    coverMediaId: mediaRef("cover_media_id"),
    status: contentStatus("status").notNull().default("published"),
    featured: boolean("featured").notNull().default(false),
    publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
    readingTimeMinutes: integer("reading_time_minutes").notNull().default(12),
    citationBibtex: text("citation_bibtex"),
    keywords: text("keywords").array().notNull(),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("research_papers_slug_idx").on(t.slug),
    index("research_papers_category_idx").on(t.category),
    index("research_papers_status_idx").on(t.status),
    index("research_papers_published_at_idx").on(t.publishedAt),
  ],
);

export type UserRow = typeof users.$inferSelect;
export type MediaRow = typeof media.$inferSelect;
export type SiteSettingsRow = typeof siteSettings.$inferSelect;
export type ProjectRow = typeof projects.$inferSelect;
export type ExperienceRoleRow = typeof experienceRoles.$inferSelect;
export type TestimonialRow = typeof testimonials.$inferSelect;
export type FaqItemRow = typeof faqItems.$inferSelect;
export type TechGroupRow = typeof techGroups.$inferSelect;
export type TechItemRow = typeof techItems.$inferSelect;
export type TrustMarkRow = typeof trustMarks.$inferSelect;
export type AuditLogRow = typeof auditLogs.$inferSelect;
export type ArticleCategoryRow = typeof articleCategories.$inferSelect;
export type ArticleRow = typeof articles.$inferSelect;
export type TechNewsRow = typeof techNews.$inferSelect;
export type TutorialRow = typeof tutorials.$inferSelect;
export type TutorialChapterRow = typeof tutorialChapters.$inferSelect;
export type TutorialLessonRow = typeof tutorialLessons.$inferSelect;
export type CourseRow = typeof courses.$inferSelect;
export type CourseChapterRow = typeof courseChapters.$inferSelect;
export type CourseLessonRow = typeof courseLessons.$inferSelect;
export type CourseEnrollmentRow = typeof courseEnrollments.$inferSelect;
export type LessonProgressRow = typeof lessonProgress.$inferSelect;
export type LearningResourceRow = typeof learningResources.$inferSelect;
export type NewsletterSubscriberRow = typeof newsletterSubscribers.$inferSelect;
export type CommentRow = typeof comments.$inferSelect;
export type ResearchPaperRow = typeof researchPapers.$inferSelect;
export type CapabilityRow = typeof capabilities.$inferSelect;
export type Role = (typeof userRole.enumValues)[number];
