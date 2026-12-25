import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import {
  checkRateLimit,
  isSameOriginHost,
  isValidSessionTokenFormat,
  resetRateLimits,
} from "@/lib/api/rate-limit";

describe("API sliding-window rate limiter", () => {
  beforeEach(() => {
    resetRateLimits();
  });

  it("allows requests within quota and blocks overflow with retryAfterSeconds", () => {
    const t0 = 1_000_000;
    assert.equal(checkRateLimit("auth:1.2.3.4", 2, 10_000, t0).allowed, true);
    assert.equal(checkRateLimit("auth:1.2.3.4", 2, 10_000, t0 + 1000).allowed, true);

    const blocked = checkRateLimit("auth:1.2.3.4", 2, 10_000, t0 + 2000);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.remaining, 0);
    assert.ok(blocked.retryAfterSeconds >= 8);

    // After the window expires, requests are allowed again.
    assert.equal(checkRateLimit("auth:1.2.3.4", 2, 10_000, t0 + 10_001).allowed, true);
  });

  it("isolates buckets per key", () => {
    const t0 = 2_000_000;
    assert.equal(checkRateLimit("auth:ip-a", 1, 10_000, t0).allowed, true);
    assert.equal(checkRateLimit("auth:ip-a", 1, 10_000, t0).allowed, false);
    assert.equal(checkRateLimit("auth:ip-b", 1, 10_000, t0).allowed, true);
  });
});

describe("CSRF same-origin host check", () => {
  it("allows matching Origin/Referer and non-browser requests without headers", () => {
    assert.equal(isSameOriginHost(null, null, "127.0.0.1:3000"), true);
    assert.equal(isSameOriginHost("http://127.0.0.1:3000", null, "127.0.0.1:3000"), true);
    assert.equal(isSameOriginHost(null, "https://chearotha.dev/admin", "chearotha.dev"), true);
  });

  it("blocks cross-origin and non-http(s) Origins", () => {
    assert.equal(isSameOriginHost("https://evil.example", null, "chearotha.dev"), false);
    assert.equal(isSameOriginHost(null, "https://evil.example/page", "chearotha.dev"), false);
    assert.equal(isSameOriginHost("javascript:alert(1)", null, "chearotha.dev"), false);
    assert.equal(isSameOriginHost("null", null, "chearotha.dev"), false);
  });
});

describe("Session token format gate", () => {
  it("accepts base64url tokens of 32-128 chars and rejects malformed strings", () => {
    assert.equal(isValidSessionTokenFormat("a".repeat(43)), true);
    assert.equal(isValidSessionTokenFormat("abc_def-123".repeat(4)), true);
    assert.equal(isValidSessionTokenFormat("short"), false);
    assert.equal(isValidSessionTokenFormat("a".repeat(129)), false);
    assert.equal(isValidSessionTokenFormat("bad token with spaces " + "a".repeat(20)), false);
    assert.equal(isValidSessionTokenFormat("'; DROP TABLE sessions;--" + "a".repeat(20)), false);
  });
});

