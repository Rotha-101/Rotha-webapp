// Pure, zero-dependency security helpers for API rate limiting, CSRF origin
// verification, and token format gating. Safe to import in Node unit tests.

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

const buckets = new Map<string, number[]>();
const MAX_TRACKED_KEYS = 5000;

/**
 * In-memory sliding-window rate limiter keyed by (bucket, clientKey).
 * Complements DB-backed login lockout with lightweight burst/flood protection.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): RateLimitResult {
  const cutoff = now - windowMs;

  // Bound memory under distributed IP floods
  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [k, timestamps] of buckets) {
      if (timestamps.length === 0 || timestamps[timestamps.length - 1] <= cutoff) {
        buckets.delete(k);
      }
    }
    if (buckets.size > MAX_TRACKED_KEYS) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey !== undefined) buckets.delete(oldestKey);
    }
  }

  const prev = buckets.get(key) ?? [];
  const active = prev.filter((ts) => ts > cutoff);

  if (active.length >= limit) {
    const oldest = active[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, active);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  active.push(now);
  buckets.set(key, active);
  return {
    allowed: true,
    remaining: Math.max(0, limit - active.length),
    retryAfterSeconds: 0,
  };
}

/** Resets all in-memory buckets (intended for unit tests only). */
export function resetRateLimits(): void {
  buckets.clear();
}

/**
 * Validates that a browser-originated request came from the same host.
 * Used as CSRF defense-in-depth for cookie-authenticated API mutations.
 * Returns true if neither Origin nor Referer is present (non-browser CLI/API)
 * or if the supplied Origin/Referer host matches the request Host header.
 */
export function isSameOriginHost(
  originHeader: string | null,
  refererHeader: string | null,
  hostHeader: string | null,
): boolean {
  const expectedHost = hostHeader?.split(",")[0]?.trim().toLowerCase();
  if (!expectedHost) return true;

  const candidate = originHeader || refererHeader;
  if (!candidate) return true;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }
    return parsed.host.toLowerCase() === expectedHost;
  } catch {
    return false;
  }
}

/** Rejects malformed or oversized session tokens before hashing/DB lookup. */
export function isValidSessionTokenFormat(token: string): boolean {
  return /^[A-Za-z0-9_-]{32,128}$/.test(token);
}

