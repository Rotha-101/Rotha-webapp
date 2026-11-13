import "server-only";

import { cookies, headers } from "next/headers";

import {
  getUserByToken,
  SESSION_COOKIE,
  type SessionUser,
} from "@/lib/auth/dal";

/**
 * Resolves the authenticated user from the HTTP request context.
 * Checks Bearer Authorization header first, then the admin session cookie.
 */
export async function getApiUser(request?: Request): Promise<SessionUser | null> {
  // 1. Check Authorization header
  if (request) {
    const authHeader = request.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      const user = await getUserByToken(token);
      if (user) return user;
    }

    const apiKey = request.headers.get("x-api-key");
    if (apiKey) {
      const user = await getUserByToken(apiKey.trim());
      if (user) return user;
    }
  }

  // 2. Check next/headers if available
  try {
    const h = await headers();
    const authHeader = h.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      const user = await getUserByToken(token);
      if (user) return user;
    }
  } catch {
    // Non-Next context or headers not available
  }

  // 3. Fallback to session cookie
  try {
    const cookieJar = await cookies();
    const token = cookieJar.get(SESSION_COOKIE)?.value;
    if (token) {
      return getUserByToken(token);
    }
  } catch {
    // Cookies not accessible in this context
  }

  return null;
}
