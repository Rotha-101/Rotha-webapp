import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  ApiError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from "@/lib/api/errors";
import { apiError, apiSuccess } from "@/lib/api/response";

describe("API Response Utilities", () => {
  it("formats successful responses with metadata and timestamp", async () => {
    const res = apiSuccess({ hello: "world" }, { status: 200, meta: { durationMs: 12 } });
    assert.equal(res.status, 200);

    const body = await res.json();
    assert.equal(body.success, true);
    assert.deepEqual(body.data, { hello: "world" });
    assert.equal(body.meta.durationMs, 12);
    assert.ok(typeof body.meta.timestamp === "string");
  });

  it("formats error responses with status, code and details", async () => {
    const res = apiError("Invalid credentials", {
      status: 401,
      code: "UNAUTHORIZED",
      details: { email: "Not found" },
    });
    assert.equal(res.status, 401);

    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(body.error.code, "UNAUTHORIZED");
    assert.equal(body.error.message, "Invalid credentials");
    assert.deepEqual(body.error.details, { email: "Not found" });
  });

  it("handles custom domain error classes with correct HTTP codes", () => {
    const baseErr = new ApiError("Base error", 500, "BASE_CODE");
    assert.equal(baseErr.status, 500);
    assert.equal(baseErr.code, "BASE_CODE");

    const valErr = new ValidationError("Bad input", { field: "required" });
    assert.equal(valErr.status, 400);
    assert.equal(valErr.code, "VALIDATION_ERROR");

    const authErr = new UnauthorizedError();
    assert.equal(authErr.status, 401);
    assert.equal(authErr.code, "UNAUTHORIZED");

    const forbidErr = new ForbiddenError();
    assert.equal(forbidErr.status, 403);
    assert.equal(forbidErr.code, "FORBIDDEN");

    const notFoundErr = new NotFoundError();
    assert.equal(notFoundErr.status, 404);
    assert.equal(notFoundErr.code, "NOT_FOUND");

    const conflictErr = new ConflictError();
    assert.equal(conflictErr.status, 409);
    assert.equal(conflictErr.code, "CONFLICT");
  });
});