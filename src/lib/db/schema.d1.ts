import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
  type AnySQLiteColumn,
} from "drizzle-orm/sqlite-core";

import type {
  AboutSettings,
  CtaSettings,
  HeroSettings,
  ProfileSettings,
  SectionHeadersSettings,
  SeoSettings,
  TrustBarSettings,
} from "@/lib/cms/settings-types";

// ============================================================================
// ENUM VALUES (Stored as validated TEXT in SQLite / Cloudflare D1)
// ============================================================================

export const USER_ROLES = ["admin", "editor"] as const;
export type Role = (typeof USER_ROLES)[number];

export const AVATAR_TONES = ["orange", "pink", "violet", "emerald"] as const;
export type AvatarTone = (typeof AVATAR_TONES)[number];

export const TRUST_MARK_SIZES = ["sm", "md", "lg"] as const;
export type TrustMarkSize = (typeof TRUST_MARK_SIZES)[number];

export const STORAGE_KINDS = ["r2", "blob", "local"] as const;
export type StorageKind = (typeof STORAGE_KINDS)[number];

export const CONTENT_STATUSES = ["draft", "published", "archived"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const DIFFICULTY_LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type DifficultyLevel = (typeof DIFFICULTY_LEVELS)[number];

export const RESOURCE_CATEGORIES = [
  "book",
  "cheatsheet",
  "dataset",
  "tool",
  "documentation",
] as const;
export type ResourceCategory = (typeof RESOURCE_CATEGORIES)[number];

export const COMMENT_STATUSES = ["pending", "approved", "rejected"] as const;
export type CommentStatus = (typeof COMMENT_STATUSES)[number];

// ============================================================================
// COMMON COLUMN HELPERS
// ============================================================================

const idColumn = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

const createdAt = () =>
  integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date());

const updatedAt = () =>
  integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date());

const updatedBy = () =>
  text("updated_by").references((): AnySQLiteColumn => users.id, {
    onDelete: "set null",
  });

const sortOrder = () => integer("sort_order").notNull().default(0);

const mediaRef = (name: string) =>
  text(name).references((): AnySQLiteColumn => media.id, { onDelete: "restrict" });

// ============================================================================
// 1. AUTH & SESSIONS
// ============================================================================

export const users = sqliteTable("users", {
  id: idColumn(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: text("role", { enum: USER_ROLES }).notNull().default("editor"),
  passwordHash: text("password_hash").notNull(),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  lastLoginAt: integer("last_login_at", { mode: "timestamp_ms" }),
  passwordChangedAt: integer("password_changed_at", { mode: "timestamp_ms" }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(), // SHA-256 hash of token
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    ip: text("ip"),
    userAgent: text("user_agent"),
    createdAt: createdAt(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const loginAttempts = sqliteTable(
  "login_attempts",
  {
    id: idColumn(),
    emailLower: text("email_lower").notNull(),
    ip: text("ip"),
    success: integer("success", { mode: "boolean" }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    index("login_attempts_email_idx").on(t.emailLower, t.createdAt),
    index("login_attempts_ip_idx").on(t.ip, t.createdAt),
  ],
);

// ============================================================================
// 2. MEDIA
// ============================================================================

export const media = sqliteTable("media", {
  id: idColumn(),
  storage: text("storage", { enum: STORAGE_KINDS }).notNull().default("r2"),
  key: text("key").notNull().unique(),
  url: text("url").notNull(),
  originalFilename: text("original_filename").notNull(),
  mime: text("mime").notNull(),
  bytes: integer("bytes").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
  blurDataUrl: text("blur_data_url"),
  alt: text("alt").notNull().default(""),
  createdBy: text("created_by").references((): AnySQLiteColumn => users.id, {
    onDelete: "set null",
  }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

// ============================================================================
// 3. SITE SETTINGS & CORE CONTENT
// ============================================================================

export const siteSettings = sqliteTable(
  "site_settings",
  {
    id: integer("id").primaryKey().default(1),
    profile: text("profile", { mode: "json" }).$type<ProfileSettings>().notNull(),
    seo: text("seo", { mode: "json" }).$type<SeoSettings>().notNull(),
    hero: text("hero", { mode: "json" }).$type<HeroSettings>().notNull(),
    about: text("about", { mode: "json" }).$type<AboutSettings>().notNull(),
    cta: text("cta", { mode: "json" }).$type<CtaSettings>().notNull(),
    trustBar: text("trust_bar", { mode: "json" }).$type<TrustBarSettings>().notNull(),
    sectionHeaders: text("section_headers", { mode: "json" })
      .$type<SectionHeadersSettings>()
      .notNull(),
    heroPortraitMediaId: mediaRef("hero_portrait_media_id").notNull(),
    aboutPhotoMediaId: mediaRef("about_photo_media_id").notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [check("site_settings_singleton", sql`${t.id} = 1`)],
);

export const projects = sqliteTable(
  "projects",
  {
    id: idColumn(),
    name: text("name").notNull(),
    domain: text("domain").notNull(),
    href: text("href").notNull(),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    description: text("description").notNull(),
    role: text("role").notNull(),
    stack: text("stack", { mode: "json" }).$type<string[]>().notNull(),
    screenshotMediaId: mediaRef("screenshot_media_id").notNull(),
    screenshotAlt: text("screenshot_alt").notNull(),
    linkLabel: text("link_label").notNull(),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    uniqueIndex("projects_one_featured")
      .on(t.featured)
      .where(sql`${t.featured} = 1`),
  ],
);

export const experienceRoles = sqliteTable(
  "experience_roles",
  {
    id: idColumn(),
    company: text("company").notNull(),
    position: text("position").notNull(),
    logoMediaId: mediaRef("logo_media_id").notNull(),
    startMonth: text("start_month").notNull(),
    endMonth: text("end_month").notNull(),
    bullets: text("bullets", { mode: "json" }).$type<string[]>().notNull(),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
);

export const testimonials = sqliteTable(
  "testimonials",
  {
    id: idColumn(),
    name: text("name").notNull(),
    title: text("title").notNull(),
    quote: text("quote").notNull(),
    avatarMediaId: mediaRef("avatar_media_id"),
    initials: text("initials"),
    tone: text("tone", { enum: AVATAR_TONES }),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    check(
      "testimonials_avatar",
      sql`${t.avatarMediaId} IS NOT NULL OR (${t.initials} IS NOT NULL AND ${t.tone} IS NOT NULL)`,
    ),
  ],
);

export const faqItems = sqliteTable("faq_items", {
  id: idColumn(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const techGroups = sqliteTable("tech_groups", {
  id: idColumn(),
  title: text("title").notNull(),
  descriptor: text("descriptor").notNull(),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const techItems = sqliteTable(
  "tech_items",
  {
    id: idColumn(),
    groupId: text("group_id")
      .notNull()
      .references(() => techGroups.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    href: text("href").notNull(),
    logoMediaId: mediaRef("logo_media_id").notNull(),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("tech_items_group_idx").on(t.groupId, t.sortOrder)],
);

export const trustMarks = sqliteTable("trust_marks", {
  id: idColumn(),
  name: text("name").notNull(),
  href: text("href"),
  logoMediaId: mediaRef("logo_media_id"),
  size: text("size", { enum: TRUST_MARK_SIZES }).notNull().default("md"),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const auditLogs = sqliteTable(
  "audit_logs",
  {
    id: idColumn(),
    userId: text("user_id").references((): AnySQLiteColumn => users.id, {
      onDelete: "set null",
    }),
    userName: text("user_name").notNull(),
    action: text("action").notNull(),
    module: text("module").notNull(),
    recordId: text("record_id"),
    changeSummary: text("change_summary").notNull(),
    details: text("details", { mode: "json" }).$type<Record<string, unknown>>(),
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

// ============================================================================
// 4. KNOWLEDGE HUB (Articles, News, Tutorials, Courses)
// ============================================================================

export const articleCategories = sqliteTable("article_categories", {
  id: idColumn(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const articles = sqliteTable(
  "articles",
  {
    id: idColumn(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    summary: text("summary").notNull(),
    content: text("content").notNull(),
    coverMediaId: mediaRef("cover_media_id"),
    categoryId: text("category_id").references((): AnySQLiteColumn => articleCategories.id, {
      onDelete: "set null",
    }),
    tags: text("tags", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    authorId: text("author_id").references((): AnySQLiteColumn => users.id, {
      onDelete: "set null",
    }),
    readingTimeMinutes: integer("reading_time_minutes").notNull().default(5),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("draft"),
    publishedAt: integer("published_at", { mode: "timestamp_ms" }),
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

export const techNews = sqliteTable(
  "tech_news",
  {
    id: idColumn(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    summary: text("summary").notNull(),
    content: text("content").notNull(),
    coverMediaId: mediaRef("cover_media_id"),
    category: text("category").notNull(),
    sourceName: text("source_name"),
    sourceUrl: text("source_url"),
    isCuratedSummary: integer("is_curated_summary", { mode: "boolean" }).notNull().default(true),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("published"),
    publishedAt: integer("published_at", { mode: "timestamp_ms" })
      .notNull()
      .$defaultFn(() => new Date()),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("tech_news_slug_idx").on(t.slug),
    index("tech_news_category_idx").on(t.category),
  ],
);

export const tutorials = sqliteTable(
  "tutorials",
  {
    id: idColumn(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    icon: text("icon").notNull().default("code"),
    difficulty: text("difficulty", { enum: DIFFICULTY_LEVELS }).notNull().default("beginner"),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("published"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("tutorials_slug_idx").on(t.slug)],
);

export const tutorialChapters = sqliteTable(
  "tutorial_chapters",
  {
    id: idColumn(),
    tutorialId: text("tutorial_id")
      .notNull()
      .references(() => tutorials.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    description: text("description"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("tutorial_chapters_tutorial_idx").on(t.tutorialId, t.sortOrder)],
);

export const tutorialLessons = sqliteTable(
  "tutorial_lessons",
  {
    id: idColumn(),
    chapterId: text("chapter_id")
      .notNull()
      .references(() => tutorialChapters.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    content: text("content").notNull(),
    codeSnippet: text("code_snippet"),
    language: text("language").notNull().default("python"),
    expectedOutput: text("expected_output"),
    isInteractive: integer("is_interactive", { mode: "boolean" }).notNull().default(true),
    quiz: text("quiz", { mode: "json" }).$type<
      {
        question: string;
        options: string[];
        answerIndex: number;
        explanation: string;
      }[]
    >(),
    sortOrder: sortOrder(),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("published"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("tutorial_lessons_chapter_idx").on(t.chapterId, t.sortOrder),
    uniqueIndex("tutorial_lessons_chapter_slug_idx").on(t.chapterId, t.slug),
  ],
);

export const courses = sqliteTable(
  "courses",
  {
    id: idColumn(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    coverMediaId: mediaRef("cover_media_id"),
    instructorName: text("instructor_name").notNull().default("Chea Rotha"),
    instructorTitle: text("instructor_title").notNull().default("Data Scientist & ML Engineer"),
    difficulty: text("difficulty", { enum: DIFFICULTY_LEVELS }).notNull().default("intermediate"),
    estimatedDuration: text("estimated_duration").notNull().default("2 hours"),
    prerequisites: text("prerequisites", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    objectives: text("objectives", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    category: text("category").notNull().default("Machine Learning"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("published"),
    sortOrder: sortOrder(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [index("courses_slug_idx").on(t.slug)],
);

export const courseChapters = sqliteTable(
  "course_chapters",
  {
    id: idColumn(),
    courseId: text("course_id")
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

export const courseLessons = sqliteTable(
  "course_lessons",
  {
    id: idColumn(),
    chapterId: text("chapter_id")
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
    quiz: text("quiz", { mode: "json" }).$type<
      {
        question: string;
        options: string[];
        answerIndex: number;
        explanation: string;
      }[]
    >(),
    sortOrder: sortOrder(),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("published"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
    updatedBy: updatedBy(),
  },
  (t) => [
    index("course_lessons_chapter_idx").on(t.chapterId, t.sortOrder),
    uniqueIndex("course_lessons_chapter_slug_idx").on(t.chapterId, t.slug),
  ],
);

export const courseEnrollments = sqliteTable(
  "course_enrollments",
  {
    id: idColumn(),
    courseId: text("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    userId: text("user_id").references((): AnySQLiteColumn => users.id, { onDelete: "set null" }),
    guestToken: text("guest_token"),
    progressPercent: integer("progress_percent").notNull().default(0),
    completedAt: integer("completed_at", { mode: "timestamp_ms" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index("course_enrollments_course_idx").on(t.courseId),
    index("course_enrollments_user_idx").on(t.userId),
    index("course_enrollments_guest_idx").on(t.guestToken),
  ],
);

export const lessonProgress = sqliteTable(
  "lesson_progress",
  {
    id: idColumn(),
    enrollmentId: text("enrollment_id")
      .notNull()
      .references(() => courseEnrollments.id, { onDelete: "cascade" }),
    lessonId: text("lesson_id").notNull(),
    completed: integer("completed", { mode: "boolean" }).notNull().default(true),
    completedAt: integer("completed_at", { mode: "timestamp_ms" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (t) => [
    uniqueIndex("lesson_progress_enrollment_lesson_idx").on(t.enrollmentId, t.lessonId),
  ],
);

// ============================================================================
// 5. LEARNING RESOURCES, COMMUNITY & RESEARCH
// ============================================================================

export const learningResources = sqliteTable("learning_resources", {
  id: idColumn(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category", { enum: RESOURCE_CATEGORIES })
    .notNull()
    .default("cheatsheet"),
  url: text("url").notNull(),
  mediaId: mediaRef("media_id"),
  isFree: integer("is_free", { mode: "boolean" }).notNull().default(true),
  sortOrder: sortOrder(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
  updatedBy: updatedBy(),
});

export const newsletterSubscribers = sqliteTable("newsletter_subscribers", {
  id: idColumn(),
  email: text("email").notNull().unique(),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  source: text("source").notNull().default("website"),
  createdAt: createdAt(),
});

export const comments = sqliteTable(
  "comments",
  {
    id: idColumn(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id").notNull(),
    authorName: text("author_name").notNull(),
    authorEmail: text("author_email").notNull(),
    content: text("content").notNull(),
    status: text("status", { enum: COMMENT_STATUSES }).notNull().default("approved"),
    createdAt: createdAt(),
  },
  (t) => [
    index("comments_target_idx").on(t.targetType, t.targetId),
    index("comments_status_idx").on(t.status),
  ],
);

export const researchPapers = sqliteTable(
  "research_papers",
  {
    id: idColumn(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    slug: text("slug").notNull().unique(),
    category: text("category").notNull(),
    authors: text("authors", { mode: "json" }).$type<string[]>().notNull(),
    affiliations: text("affiliations", { mode: "json" }).$type<string[]>().notNull(),
    publicationVenue: text("publication_venue"),
    doi: text("doi"),
    abstract: text("abstract").notNull(),
    content: text("content").notNull(),
    pdfUrl: text("pdf_url"),
    coverMediaId: mediaRef("cover_media_id"),
    status: text("status", { enum: CONTENT_STATUSES }).notNull().default("published"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    publishedAt: integer("published_at", { mode: "timestamp_ms" })
      .notNull()
      .$defaultFn(() => new Date()),
    readingTimeMinutes: integer("reading_time_minutes").notNull().default(12),
    citationBibtex: text("citation_bibtex"),
    keywords: text("keywords", { mode: "json" }).$type<string[]>().notNull(),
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

// ============================================================================
// INFERRED ROW TYPES
// ============================================================================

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

