import "server-only";

import { createHash, randomBytes } from "node:crypto";

import { and, count, eq, gt, lt, ne } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { isValidSessionTokenFormat } from "@/lib/api/rate-limit";
import { can, type Permission, type Role } from "@/lib/auth/permissions";
import { getDb } from "@/lib/db";
import { loginAttempts, sessions, users } from "@/lib/db/schema";

// The data access layer for auth. proxy.ts only checks that a cookie EXISTS
// (it is optimistic and can be skipped); every admin page and every server
// action re-verifies here against the database. Wall-clock reads in this file
// are real time checks (expiry, lockouts), not rendered content, so they do
// not go through lib/now.

export const SESSION_COOKIE = "admin_session";
const SESSION_DAYS = 7;
const RENEW_WITHIN_MS = 24 * 60 * 60 * 1000;
const LOCK_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS_PER_EMAIL = 5;
const MAX_FAILS_PER_IP = 20;

export interface SessionUser {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: Role;
  readonly sessionId: string;
  readonly sessionExpiresAt: Date;
}

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

const cookieOptions = (expires: Date) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  // Scoped to the admin: public pages never receive the cookie, so they stay
  // cookie-free and fully cacheable.
  path: "/admin",
  expires,
});

/** Resolves an active user session by its raw bearer token or cookie value. */
export async function getUserByToken(token: string): Promise<SessionUser | null> {
  if (!token || !isValidSessionTokenFormat(token)) return null;

  const [row] = await getDb()
    .select({
      sessionId: sessions.id,
      expiresAt: sessions.expiresAt,
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      isActive: users.isActive,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.id, hashToken(token)), gt(sessions.expiresAt, new Date())));

  if (!row || !row.isActive) return null;
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role,
    sessionId: row.sessionId,
    sessionExpiresAt: row.expiresAt,
  };
}

/** Reads and verifies the session. Role and active flag are read fresh on
 *  every request, so a demotion or deactivation applies immediately. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return getUserByToken(token);
});

/** For pages: no session → the login page, remembering where we were. */
export async function requireUser(next = "/admin"): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/admin/login?next=${encodeURIComponent(next)}`);
  return user;
}

/** For pages: the user plus whether they may see this page at all. */
export async function requirePagePermission(permission: Permission, next?: string) {
  const user = await requireUser(next);
  return { user, allowed: can(user.role, permission) };
}

export async function requestMeta() {
  const h = await headers();
  return {
    // First hop of x-forwarded-for is the client on Vercel; fall back for
    // local development where there is no proxy in front.
    ip: (
      h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      h.get("x-real-ip")?.trim() ||
      "local"
    ).slice(0, 64),
    userAgent: h.get("user-agent")?.slice(0, 300) ?? null,
  };
}

/** Creates a session row and sets the cookie. Returns the session token. */
export async function startSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const { ip, userAgent } = await requestMeta();
  await getDb().insert(sessions).values({ id: hashToken(token), userId, expiresAt, ip, userAgent });
  (await cookies()).set(SESSION_COOKIE, token, cookieOptions(expiresAt));
  return token;
}

/** Slides the session forward when it is close to expiry. Cookies can only be
 *  written from actions, so this runs at the start of every admin action. */
export async function renewSessionIfNeeded(user: SessionUser): Promise<void> {
  if (user.sessionExpiresAt.getTime() - Date.now() > RENEW_WITHIN_MS) return;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return;
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await getDb().update(sessions).set({ expiresAt }).where(eq(sessions.id, user.sessionId));
  (await cookies()).set(SESSION_COOKIE, token, cookieOptions(expiresAt));
}

export async function endSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await getDb().delete(sessions).where(eq(sessions.id, hashToken(token)));
  jar.set(SESSION_COOKIE, "", { ...cookieOptions(new Date(0)), maxAge: 0 });
}

export async function endOtherSessions(user: SessionUser): Promise<number> {
  const removed = await getDb()
    .delete(sessions)
    .where(and(eq(sessions.userId, user.id), ne(sessions.id, user.sessionId)))
    .returning({ id: sessions.id });
  return removed.length;
}

// ------------------------------------------------------------- rate limits

export async function isLoginLocked(email: string, ip: string): Promise<boolean> {
  const since = new Date(Date.now() - LOCK_WINDOW_MS);
  const db = getDb();
  const [[byEmail], [byIp]] = await Promise.all([
    db
      .select({ n: count() })
      .from(loginAttempts)
      .where(and(eq(loginAttempts.emailLower, email), eq(loginAttempts.success, false), gt(loginAttempts.createdAt, since))),
    db
      .select({ n: count() })
      .from(loginAttempts)
      .where(and(eq(loginAttempts.ip, ip), eq(loginAttempts.success, false), gt(loginAttempts.createdAt, since))),
  ]);
  return byEmail.n >= MAX_FAILS_PER_EMAIL || byIp.n >= MAX_FAILS_PER_IP;
}

export async function recordLoginAttempt(email: string, ip: string, success: boolean) {
  const db = getDb();
  await db.insert(loginAttempts).values({ emailLower: email, ip, success });
  // Opportunistic pruning keeps the table small without a cron job.
  if (success) {
    await db
      .delete(loginAttempts)
      .where(lt(loginAttempts.createdAt, new Date(Date.now() - 24 * 60 * 60 * 1000)));
  }
}

/** Only same-site admin paths — never an open redirect. */
export function safeNext(next: unknown): string {
  return typeof next === "string" && /^\/admin(\/|$|\?)/.test(next) && !next.startsWith("//")
    ? next
    : "/admin";
}
