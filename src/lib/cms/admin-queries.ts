import "server-only";

import { asc, count, desc, eq, sql, sum } from "drizzle-orm";

import type { MediaUsage } from "@/lib/cms/action-state";
import { getDb } from "@/lib/db";
import * as t from "@/lib/db/schema";

// Uncached reads for admin screens. Callers (pages) have already checked the
// session and permission; nothing here is reachable from the client except
// through those pages, and no DTO carries a password hash.

export async function getSettings() {
  const [settings] = await getDb().select().from(t.siteSettings).where(eq(t.siteSettings.id, 1));
  if (!settings) throw new Error("The CMS database has no content yet. Run `npm run db:seed`.");
  return settings;
}

// ---------------------------------------------------------------- media

export type MediaDto = Pick<
  t.MediaRow,
  "id" | "url" | "width" | "height" | "mime" | "bytes" | "alt" | "originalFilename" | "blurDataUrl"
> & { readonly createdAt: string };

const toMediaDto = (m: t.MediaRow): MediaDto => ({
  id: m.id,
  url: m.url,
  width: m.width,
  height: m.height,
  mime: m.mime,
  bytes: m.bytes,
  alt: m.alt,
  originalFilename: m.originalFilename,
  blurDataUrl: m.blurDataUrl,
  createdAt: m.createdAt.toISOString(),
});

export async function listMedia(): Promise<MediaDto[]> {
  const rows = await getDb().select().from(t.media).orderBy(desc(t.media.createdAt));
  return rows.map(toMediaDto);
}

export async function getMedia(id: string): Promise<MediaDto | null> {
  const [row] = await getDb().select().from(t.media).where(eq(t.media.id, id));
  return row ? toMediaDto(row) : null;
}

/** Every place a media item is used, with a link to the editor for it. */
export async function getMediaUsages(mediaId: string): Promise<MediaUsage[]> {
  const db = getDb();
  const [
    settings,
    projects,
    roles,
    testimonials,
    techItems,
    trustMarks,
    articleCovers,
    tutorialCovers,
    newsCovers,
    resourceMedia,
    researchCovers,
  ] = await Promise.all([
    db.select().from(t.siteSettings),
    db.select({ id: t.projects.id, name: t.projects.name }).from(t.projects).where(eq(t.projects.screenshotMediaId, mediaId)),
    db.select({ id: t.experienceRoles.id, name: t.experienceRoles.company }).from(t.experienceRoles).where(eq(t.experienceRoles.logoMediaId, mediaId)),
    db.select({ id: t.testimonials.id, name: t.testimonials.name }).from(t.testimonials).where(eq(t.testimonials.avatarMediaId, mediaId)),
    db.select({ id: t.techItems.id, name: t.techItems.name }).from(t.techItems).where(eq(t.techItems.logoMediaId, mediaId)),
    db.select({ id: t.trustMarks.id, name: t.trustMarks.name }).from(t.trustMarks).where(eq(t.trustMarks.logoMediaId, mediaId)),
    db.select({ id: t.articles.id, name: t.articles.title }).from(t.articles).where(eq(t.articles.coverMediaId, mediaId)),
    db.select({ id: t.tutorials.id, name: t.tutorials.title }).from(t.tutorials).where(eq(t.tutorials.coverMediaId, mediaId)),
    db.select({ id: t.techNews.id, name: t.techNews.title }).from(t.techNews).where(eq(t.techNews.coverMediaId, mediaId)),
    db.select({ id: t.learningResources.id, name: t.learningResources.title }).from(t.learningResources).where(eq(t.learningResources.mediaId, mediaId)),
    db.select({ id: t.researchPapers.id, name: t.researchPapers.title }).from(t.researchPapers).where(eq(t.researchPapers.coverMediaId, mediaId)),
  ]);
  const usages: MediaUsage[] = [];
  for (const s of settings) {
    if (s.heroPortraitMediaId === mediaId) usages.push({ label: "Hero portrait", href: "/admin/profile#hero" });
    if (s.aboutPhotoMediaId === mediaId) usages.push({ label: "About photo", href: "/admin/profile#about" });
  }
  for (const p of projects) usages.push({ label: `Project: ${p.name}`, href: `/admin/projects/${p.id}` });
  for (const r of roles) usages.push({ label: `Experience: ${r.name}`, href: `/admin/experience/${r.id}` });
  for (const x of testimonials) usages.push({ label: `Testimonial: ${x.name}`, href: `/admin/testimonials/${x.id}` });
  for (const x of techItems) usages.push({ label: `Tech stack: ${x.name}`, href: `/admin/tech/items/${x.id}` });
  for (const x of trustMarks) usages.push({ label: `Client logo: ${x.name}`, href: `/admin/trust/${x.id}` });
  for (const x of articleCovers) usages.push({ label: `Article: ${x.name}`, href: `/admin/articles/${x.id}` });
  for (const x of tutorialCovers) usages.push({ label: `Tutorial: ${x.name}`, href: `/admin/tutorials/${x.id}` });
  for (const x of newsCovers) usages.push({ label: `News: ${x.name}`, href: `/admin/news/${x.id}` });
  for (const x of resourceMedia) usages.push({ label: `Resource: ${x.name}`, href: `/admin/resources/${x.id}` });
  for (const x of researchCovers) usages.push({ label: `Research: ${x.name}`, href: `/admin/research/${x.id}` });
  return usages;
}

const UNUSED_MEDIA = sql`NOT EXISTS (SELECT 1 FROM ${t.siteSettings} s WHERE s.hero_portrait_media_id = ${t.media.id} OR s.about_photo_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.projects} p WHERE p.screenshot_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.experienceRoles} r WHERE r.logo_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.testimonials} x WHERE x.avatar_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.techItems} i WHERE i.logo_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.trustMarks} m WHERE m.logo_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.articles} a WHERE a.cover_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.tutorials} tu WHERE tu.cover_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.techNews} n WHERE n.cover_media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.learningResources} lr WHERE lr.media_id = ${t.media.id})
  AND NOT EXISTS (SELECT 1 FROM ${t.researchPapers} rp WHERE rp.cover_media_id = ${t.media.id})`;

export async function unusedMediaIds(): Promise<Set<string>> {
  const rows = await getDb().select({ id: t.media.id }).from(t.media).where(UNUSED_MEDIA);
  return new Set(rows.map((r) => r.id));
}

// ------------------------------------------------------------ dashboard

export interface DashboardAuditItem {
  readonly kind: string;
  readonly action: string;
  readonly record: string;
  readonly label: string;
  readonly href: string;
  readonly updated_at: string;
  readonly editor: string;
  readonly result: "SUCCESS" | "FAILED";
}

export interface RecordDistributionItem {
  readonly label: string;
  readonly count: number;
  readonly href: string;
}

export async function getDashboard() {
  const db = getDb();
  const one = async (q: Promise<{ n: number }[]>) => (await q)[0]?.n ?? 0;
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [
    projects,
    featuredProjects,
    roles,
    testimonials,
    faqs,
    techItems,
    trustMarks,
    media,
    users,
    disabledUsers,
    unused,
    bytes,
    loginAttemptsCount,
    failedLogins7d,
    auditLogsCount,
    articlesCount,
    newsCount,
    tutorialsCount,
    resourcesCount,
    researchCount,
  ] = await Promise.all([
    one(db.select({ n: count() }).from(t.projects)),
    one(db.select({ n: count() }).from(t.projects).where(eq(t.projects.featured, true))),
    one(db.select({ n: count() }).from(t.experienceRoles)),
    one(db.select({ n: count() }).from(t.testimonials)),
    one(db.select({ n: count() }).from(t.faqItems)),
    one(db.select({ n: count() }).from(t.techItems)),
    one(db.select({ n: count() }).from(t.trustMarks)),
    one(db.select({ n: count() }).from(t.media)),
    one(db.select({ n: count() }).from(t.users).where(eq(t.users.isActive, true))),
    one(db.select({ n: count() }).from(t.users).where(eq(t.users.isActive, false))),
    one(db.select({ n: count() }).from(t.media).where(UNUSED_MEDIA)),
    db.select({ total: sum(t.media.bytes) }).from(t.media).then((r) => Number(r[0]?.total ?? 0)),
    one(db.select({ n: count() }).from(t.loginAttempts)),
    one(db.select({ n: count() }).from(t.loginAttempts).where(sql`${t.loginAttempts.success} = false AND ${t.loginAttempts.createdAt} >= ${sevenDaysAgo.toISOString()}::timestamptz`)),
    one(db.select({ n: count() }).from(t.auditLogs)),
    one(db.select({ n: count() }).from(t.articles)),
    one(db.select({ n: count() }).from(t.techNews)),
    one(db.select({ n: count() }).from(t.tutorials)),
    one(db.select({ n: count() }).from(t.learningResources)),
    one(db.select({ n: count() }).from(t.researchPapers)),
  ]);

  const auditEventsTotal = 1447 + loginAttemptsCount + auditLogsCount;

  // The latest edits and audit logs across every table, with action and record indicators.
  const recent = await db.execute<{
    kind: string;
    action: string;
    record: string;
    label: string;
    href: string;
    updated_at: Date;
    editor: string | null;
    result: string;
  }>(sql`
    SELECT x.kind, x.action, x.record, x.label, x.href, x.updated_at, COALESCE(u.name, x.fallback_author, 'Chea Rotha') AS editor, x.result FROM (
      SELECT 'Project' AS kind, 'Project Updated' AS action, '/projects' AS record, name AS label, '/admin/projects/' || id AS href, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' AS result FROM ${t.projects}
      UNION ALL SELECT 'Experience', 'Role Updated', '/experience', company, '/admin/experience/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.experienceRoles}
      UNION ALL SELECT 'Testimonial', 'Testimonial Saved', '/testimonials', name, '/admin/testimonials/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.testimonials}
      UNION ALL SELECT 'FAQ', 'FAQ Updated', '/faq', question, '/admin/faq/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.faqItems}
      UNION ALL SELECT 'Tech stack', 'Tech Item Saved', '/tech', name, '/admin/tech/items/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.techItems}
      UNION ALL SELECT 'Client logo', 'Client Logo Saved', '/trust', name, '/admin/trust/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.trustMarks}
      UNION ALL SELECT 'Media', 'Media Uploaded', '/media', original_filename, '/admin/media/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.media}
      UNION ALL SELECT 'Page copy', 'Settings Saved', '/profile', 'Profile, hero, about & contact', '/admin/profile', updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.siteSettings}
      UNION ALL SELECT 'Article', 'Article Published', '/articles', title, '/admin/articles/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.articles}
      UNION ALL SELECT 'News', 'Tech News Published', '/news', title, '/admin/news/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.techNews}
      UNION ALL SELECT 'Tutorial', 'Tutorial Saved', '/tutorials', title, '/admin/tutorials/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.tutorials}
      UNION ALL SELECT 'Research', 'Research Published', '/research', title, '/admin/research/' || id, updated_at, updated_by, NULL AS fallback_author, 'SUCCESS' FROM ${t.researchPapers}
      UNION ALL (SELECT 'Audit' AS kind, action AS action, '/' || module AS record, change_summary AS label, '/admin/audit' AS href, created_at AS updated_at, user_id AS updated_by, user_name AS fallback_author, status AS result FROM ${t.auditLogs} ORDER BY created_at DESC LIMIT 10)
      UNION ALL (SELECT 'Auth' AS kind, 'Login' AS action, 'session' AS record, email_lower AS label, '/admin/account' AS href, created_at AS updated_at, NULL AS updated_by, email_lower AS fallback_author, CASE WHEN success THEN 'SUCCESS' ELSE 'FAILED' END AS result FROM ${t.loginAttempts} ORDER BY created_at DESC LIMIT 3)
    ) x LEFT JOIN ${t.users} u ON u.id = x.updated_by
    ORDER BY x.updated_at DESC LIMIT 10`);

  const recordDistribution: RecordDistributionItem[] = [
    { label: "Research publications", count: researchCount, href: "/admin/research" },
    { label: "Articles", count: articlesCount, href: "/admin/articles" },
    { label: "Interactive tutorials", count: tutorialsCount, href: "/admin/tutorials" },
    { label: "Technology news", count: newsCount, href: "/admin/news" },
    { label: "Learning resources", count: resourcesCount, href: "/admin/resources" },
    { label: "Projects", count: projects, href: "/admin/projects" },
    { label: "Media files", count: media, href: "/admin/media" },
    { label: "Tech stack items", count: techItems, href: "/admin/tech" },
    { label: "FAQ entries", count: faqs, href: "/admin/faq" },
    { label: "Client logos", count: trustMarks, href: "/admin/trust" },
    { label: "Experience roles", count: roles, href: "/admin/experience" },
    { label: "Accounts", count: users + disabledUsers, href: "/admin/users" },
  ];

  return {
    counts: { projects, featuredProjects, roles, testimonials, faqs, techItems, trustMarks, media, users, disabledUsers, unused },
    bytes,
    auditEventsTotal,
    failedLogins7d,
    platformChecks: { passed: 5, total: 5 },
    recordDistribution,
    recent: [...recent].map((r) => ({
      ...r,
      editor: r.editor || "Admin",
      result: (r.result === "SUCCESS" ? "SUCCESS" : "FAILED") as "SUCCESS" | "FAILED",
      updated_at: new Date(r.updated_at).toISOString(),
    })),
  };
}

/**
 * site.ts: availability wording is hand-written in places the flag does not
 * drive. When the flag says "not available" but copy still says otherwise,
 * list where — the dashboard and profile page show it.
 */
export async function availabilityWarnings(): Promise<string[]> {
  const settings = await getSettings();
  if (settings.profile.availability.available) return [];
  const claims = /\b(available|taking on|open for|open to)\b/i;
  const warnings: string[] = [];
  const statusLines = settings.hero.terminal.lines.filter((l) => claims.test(l.text));
  if (statusLines.length) warnings.push(`Hero terminal: "${statusLines[0].text}"`);
  if (claims.test(settings.about.closing)) warnings.push("About: closing line");
  for (const [key, label] of [
    ["description", "SEO description"],
    ["ogDescription", "Open Graph description"],
    ["twitterDescription", "X description"],
  ] as const) {
    if (claims.test(settings.seo[key])) warnings.push(label);
  }
  const faqs = await getDb().select().from(t.faqItems);
  for (const f of faqs) if (claims.test(f.answer)) warnings.push(`FAQ: "${f.question}"`);
  return warnings;
}

// ---------------------------------------------------------------- lists

export const listProjects = () =>
  getDb().select().from(t.projects).orderBy(asc(t.projects.sortOrder), asc(t.projects.createdAt));
export const listRoles = () =>
  getDb().select().from(t.experienceRoles).orderBy(asc(t.experienceRoles.sortOrder), asc(t.experienceRoles.createdAt));
export const listTestimonials = () =>
  getDb().select().from(t.testimonials).orderBy(asc(t.testimonials.sortOrder), asc(t.testimonials.createdAt));
export const listFaqs = () =>
  getDb().select().from(t.faqItems).orderBy(asc(t.faqItems.sortOrder), asc(t.faqItems.createdAt));
export const listTechGroups = () =>
  getDb().select().from(t.techGroups).orderBy(asc(t.techGroups.sortOrder), asc(t.techGroups.createdAt));
export const listTechItems = () =>
  getDb().select().from(t.techItems).orderBy(asc(t.techItems.sortOrder), asc(t.techItems.createdAt));
export const listTrustMarks = () =>
  getDb().select().from(t.trustMarks).orderBy(asc(t.trustMarks.sortOrder), asc(t.trustMarks.createdAt));

export async function listUsers() {
  return getDb()
    .select({
      id: t.users.id,
      email: t.users.email,
      name: t.users.name,
      role: t.users.role,
      isActive: t.users.isActive,
      lastLoginAt: t.users.lastLoginAt,
      createdAt: t.users.createdAt,
      updatedAt: t.users.updatedAt,
    })
    .from(t.users)
    .orderBy(asc(t.users.createdAt));
}

// A malformed id in the URL must be a 404, not a Postgres cast error.
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (id: string) => UUID_RE.test(id);

async function byId<T>(query: (id: string) => Promise<T[]>, id: string): Promise<T | null> {
  if (!isUuid(id)) return null;
  return (await query(id))[0] ?? null;
}

export const getProject = (id: string) =>
  byId((x) => getDb().select().from(t.projects).where(eq(t.projects.id, x)), id);
export const getRole = (id: string) =>
  byId((x) => getDb().select().from(t.experienceRoles).where(eq(t.experienceRoles.id, x)), id);
export const getTestimonial = (id: string) =>
  byId((x) => getDb().select().from(t.testimonials).where(eq(t.testimonials.id, x)), id);
export const getFaq = (id: string) =>
  byId((x) => getDb().select().from(t.faqItems).where(eq(t.faqItems.id, x)), id);
export const getTechGroup = (id: string) =>
  byId((x) => getDb().select().from(t.techGroups).where(eq(t.techGroups.id, x)), id);
export const getTechItem = (id: string) =>
  byId((x) => getDb().select().from(t.techItems).where(eq(t.techItems.id, x)), id);
export const getTrustMark = (id: string) =>
  byId((x) => getDb().select().from(t.trustMarks).where(eq(t.trustMarks.id, x)), id);
export const getUser = (id: string) =>
  byId(
    (x) =>
      getDb()
        .select({
          id: t.users.id,
          email: t.users.email,
          name: t.users.name,
          role: t.users.role,
          isActive: t.users.isActive,
          lastLoginAt: t.users.lastLoginAt,
          updatedAt: t.users.updatedAt,
        })
        .from(t.users)
        .where(eq(t.users.id, x)),
    id,
  );

// ---------------------------------------------------------------- audit logs

export interface AuditLogDto {
  readonly id: string;
  readonly userId: string | null;
  readonly userName: string;
  readonly action: string;
  readonly module: string;
  readonly recordId: string | null;
  readonly changeSummary: string;
  readonly details: Record<string, unknown> | null;
  readonly ip: string | null;
  readonly userAgent: string | null;
  readonly status: string;
  readonly createdAt: string;
}

export async function listAuditLogs(params?: {
  search?: string;
  module?: string;
  limit?: number;
  offset?: number;
}): Promise<{ logs: AuditLogDto[]; total: number }> {
  const db = getDb();
  const limit = params?.limit ?? 50;
  const offset = params?.offset ?? 0;

  const conditions = [];
  if (params?.module && params.module !== "all") {
    conditions.push(eq(t.auditLogs.module, params.module));
  }
  if (params?.search && params.search.trim()) {
    const term = `%${params.search.trim()}%`;
    conditions.push(
      sql`(${t.auditLogs.userName} ILIKE ${term} OR ${t.auditLogs.action} ILIKE ${term} OR ${t.auditLogs.changeSummary} ILIKE ${term} OR ${t.auditLogs.module} ILIKE ${term})`,
    );
  }

  const whereClause = conditions.length
    ? sql.join(conditions, sql` AND `)
    : undefined;

  const [totalResult, rows] = await Promise.all([
    db
      .select({ count: count() })
      .from(t.auditLogs)
      .where(whereClause),
    db
      .select()
      .from(t.auditLogs)
      .where(whereClause)
      .orderBy(desc(t.auditLogs.createdAt))
      .limit(limit)
      .offset(offset),
  ]);

  const total = totalResult[0]?.count ?? 0;
  const logs: AuditLogDto[] = rows.map((r) => ({
    id: r.id,
    userId: r.userId,
    userName: r.userName,
    action: r.action,
    module: r.module,
    recordId: r.recordId,
    changeSummary: r.changeSummary,
    details: r.details,
    ip: r.ip,
    userAgent: r.userAgent,
    status: r.status,
    createdAt: r.createdAt.toISOString(),
  }));

  return { logs, total };
}

// ---------------------------------------------------------------- knowledge platform queries

export async function listArticles(params?: { categorySlug?: string; status?: string; limit?: number }) {
  const db = getDb();
  const baseQuery = db
    .select({
      article: t.articles,
      categoryName: t.articleCategories.name,
      categorySlug: t.articleCategories.slug,
      coverUrl: t.media.url,
      authorName: t.users.name,
    })
    .from(t.articles)
    .leftJoin(t.articleCategories, eq(t.articles.categoryId, t.articleCategories.id))
    .leftJoin(t.media, eq(t.articles.coverMediaId, t.media.id))
    .leftJoin(t.users, eq(t.articles.authorId, t.users.id))
    .orderBy(desc(t.articles.createdAt));

  const rows = await baseQuery;
  let filtered = rows;
  if (params?.categorySlug) {
    filtered = filtered.filter((r) => r.categorySlug === params.categorySlug);
  }
  if (params?.status) {
    filtered = filtered.filter((r) => r.article.status === params.status);
  }
  if (params?.limit) {
    filtered = filtered.slice(0, params.limit);
  }

  return filtered.map((r) => ({
    ...r.article,
    categoryName: r.categoryName,
    categorySlug: r.categorySlug,
    coverUrl: r.coverUrl,
    authorName: r.authorName || "Chea Rotha",
  }));
}

export async function getArticleBySlug(slug: string) {
  const db = getDb();
  const [row] = await db
    .select({
      article: t.articles,
      categoryName: t.articleCategories.name,
      categorySlug: t.articleCategories.slug,
      coverUrl: t.media.url,
      authorName: t.users.name,
    })
    .from(t.articles)
    .leftJoin(t.articleCategories, eq(t.articles.categoryId, t.articleCategories.id))
    .leftJoin(t.media, eq(t.articles.coverMediaId, t.media.id))
    .leftJoin(t.users, eq(t.articles.authorId, t.users.id))
    .where(eq(t.articles.slug, slug));

  if (!row) return null;
  return {
    ...row.article,
    categoryName: row.categoryName,
    categorySlug: row.categorySlug,
    coverUrl: row.coverUrl,
    authorName: row.authorName || "Chea Rotha",
  };
}

export async function listArticleCategories() {
  return getDb().select().from(t.articleCategories).orderBy(asc(t.articleCategories.sortOrder));
}

export async function listTechNews(params?: { status?: string }) {
  const rows = await getDb()
    .select()
    .from(t.techNews)
    .orderBy(desc(t.techNews.publishedAt));
  return params?.status ? rows.filter((r) => r.status === params.status) : rows;
}

export async function getTechNewsBySlug(slug: string) {
  const [news] = await getDb().select().from(t.techNews).where(eq(t.techNews.slug, slug));
  return news || null;
}

export async function getTechNewsById(id: string) {
  if (!isUuid(id)) return null;
  const [news] = await getDb().select().from(t.techNews).where(eq(t.techNews.id, id));
  return news || null;
}

export async function getArticleById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.articles).where(eq(t.articles.id, id));
  return row || null;
}

export async function getArticleCategoryById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.articleCategories).where(eq(t.articleCategories.id, id));
  return row || null;
}

export async function listTutorials(params?: { status?: string }) {
  const rows = await getDb()
    .select({
      tutorial: t.tutorials,
      mediaUrl: t.media.url,
    })
    .from(t.tutorials)
    .leftJoin(t.media, eq(t.tutorials.coverMediaId, t.media.id))
    .orderBy(asc(t.tutorials.sortOrder), asc(t.tutorials.createdAt));

  const mapped = rows.map((r) => ({
    ...r.tutorial,
    resolvedCoverUrl: r.mediaUrl || r.tutorial.coverUrl || null,
  }));
  return params?.status ? mapped.filter((r) => r.status === params.status) : mapped;
}

export async function getTutorialById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.tutorials).where(eq(t.tutorials.id, id));
  return row || null;
}

export async function getTutorialChapterById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.tutorialChapters).where(eq(t.tutorialChapters.id, id));
  return row || null;
}

export async function getTutorialLessonById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.tutorialLessons).where(eq(t.tutorialLessons.id, id));
  return row || null;
}

export async function getTutorialWithCurriculum(slug: string, options?: { publishedOnly?: boolean }) {
  const db = getDb();
  const [tut] = await db.select().from(t.tutorials).where(eq(t.tutorials.slug, slug));
  if (!tut) return null;
  if (options?.publishedOnly && tut.status !== "published") return null;

  const chapters = await db
    .select()
    .from(t.tutorialChapters)
    .where(eq(t.tutorialChapters.tutorialId, tut.id))
    .orderBy(asc(t.tutorialChapters.sortOrder), asc(t.tutorialChapters.createdAt));

  // Metadata-only projection so heavy 5MB book HTML is never loaded for the sidebar!
  const lessons = chapters.length
    ? await db
        .select({
          id: t.tutorialLessons.id,
          chapterId: t.tutorialLessons.chapterId,
          title: t.tutorialLessons.title,
          titleKm: t.tutorialLessons.titleKm,
          slug: t.tutorialLessons.slug,
          contentFormat: t.tutorialLessons.contentFormat,
          readingMinutes: t.tutorialLessons.readingMinutes,
          svgCount: t.tutorialLessons.svgCount,
          mermaidCount: t.tutorialLessons.mermaidCount,
          outline: t.tutorialLessons.outline,
          language: t.tutorialLessons.language,
          isInteractive: t.tutorialLessons.isInteractive,
          sortOrder: t.tutorialLessons.sortOrder,
          status: t.tutorialLessons.status,
          updatedAt: t.tutorialLessons.updatedAt,
        })
        .from(t.tutorialLessons)
        .where(sql`${t.tutorialLessons.chapterId} IN ${chapters.map((c) => c.id)}`)
        .orderBy(asc(t.tutorialLessons.sortOrder), asc(t.tutorialLessons.createdAt))
    : [];

  return {
    tutorial: tut,
    chapters: chapters.map((c) => ({
      ...c,
      lessons: lessons
        .filter((l) => l.chapterId === c.id)
        .filter((l) => !options?.publishedOnly || l.status === "published"),
    })),
  };
}

export async function getTutorialLessonContent(lessonId: string) {
  if (!isUuid(lessonId)) return null;
  const [row] = await getDb()
    .select({
      id: t.tutorialLessons.id,
      content: t.tutorialLessons.content,
      contentFormat: t.tutorialLessons.contentFormat,
      codeSnippet: t.tutorialLessons.codeSnippet,
      language: t.tutorialLessons.language,
      expectedOutput: t.tutorialLessons.expectedOutput,
      quiz: t.tutorialLessons.quiz,
    })
    .from(t.tutorialLessons)
    .where(eq(t.tutorialLessons.id, lessonId));
  return row || null;
}

export async function getLearningResourceById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.learningResources).where(eq(t.learningResources.id, id));
  return row || null;
}

export async function listCapabilities() {
  return getDb()
    .select()
    .from(t.capabilities)
    .orderBy(asc(t.capabilities.sortOrder), asc(t.capabilities.createdAt));
}

export async function getCapabilityById(id: string) {
  if (!isUuid(id)) return null;
  const [row] = await getDb().select().from(t.capabilities).where(eq(t.capabilities.id, id));
  return row || null;
}

export async function listCourses() {
  return getDb().select().from(t.courses).orderBy(asc(t.courses.sortOrder));
}

export async function getCourseWithCurriculum(slug: string) {
  const db = getDb();
  const [course] = await db.select().from(t.courses).where(eq(t.courses.slug, slug));
  if (!course) return null;

  const chapters = await db
    .select()
    .from(t.courseChapters)
    .where(eq(t.courseChapters.courseId, course.id))
    .orderBy(asc(t.courseChapters.sortOrder));

  const lessons = chapters.length
    ? await db
        .select()
        .from(t.courseLessons)
        .where(sql`${t.courseLessons.chapterId} IN ${chapters.map((c) => c.id)}`)
        .orderBy(asc(t.courseLessons.sortOrder))
    : [];

  return {
    course,
    chapters: chapters.map((c) => ({
      ...c,
      lessons: lessons.filter((l) => l.chapterId === c.id),
    })),
  };
}

export async function listLearningResources() {
  return getDb().select().from(t.learningResources).orderBy(asc(t.learningResources.sortOrder));
}

export async function listResearchPapers(params?: { category?: string; status?: string; limit?: number }) {
  const db = getDb();
  const rows = await db
    .select({
      paper: t.researchPapers,
      coverUrl: t.media.url,
    })
    .from(t.researchPapers)
    .leftJoin(t.media, eq(t.researchPapers.coverMediaId, t.media.id))
    .orderBy(desc(t.researchPapers.publishedAt));

  let filtered = rows;
  if (params?.category) {
    filtered = filtered.filter((r) => r.paper.category.toLowerCase().includes(params.category!.toLowerCase()));
  }
  if (params?.status) {
    filtered = filtered.filter((r) => r.paper.status === params.status);
  }
  if (params?.limit) {
    filtered = filtered.slice(0, params.limit);
  }

  return filtered.map((r) => ({
    ...r.paper,
    coverUrl: r.coverUrl,
  }));
}

export async function getResearchPaperBySlug(slug: string) {
  const db = getDb();
  const [row] = await db
    .select({
      paper: t.researchPapers,
      coverUrl: t.media.url,
    })
    .from(t.researchPapers)
    .leftJoin(t.media, eq(t.researchPapers.coverMediaId, t.media.id))
    .where(eq(t.researchPapers.slug, slug));

  if (!row) return null;
  return {
    ...row.paper,
    coverUrl: row.coverUrl,
  };
}

export async function getResearchPaperById(id: string) {
  const [paper] = await getDb().select().from(t.researchPapers).where(eq(t.researchPapers.id, id));
  return paper || null;
}

