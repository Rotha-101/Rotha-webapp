import "server-only";

import { randomUUID } from "node:crypto";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { getApiUser } from "@/lib/api/auth";
import {
  ApiError,
  ForbiddenError,
  RateLimitError,
  UnauthorizedError,
  ValidationError,
} from "@/lib/api/errors";
import { checkRateLimit, isSameOriginHost } from "@/lib/api/rate-limit";
import { apiError, apiSuccess } from "@/lib/api/response";
import type { SessionUser } from "@/lib/auth/dal";
import { can, type Permission } from "@/lib/auth/permissions";
import { revalidateCms } from "@/lib/cms/revalidate";

export interface ApiHandlerContext<TBody = unknown, TParams = Record<string, string | string[]>> {
  readonly request: NextRequest;
  readonly user: SessionUser | null;
  readonly body: TBody;
  readonly params: TParams;
  readonly searchParams: URLSearchParams;
}

export interface ApiHandlerOptions<
  TBodySchema extends z.ZodType | undefined = undefined,
  TParams = Record<string, string | string[]>,
> {
  readonly auth?: "none" | "optional" | "required";
  readonly permission?: Permission;
  readonly bodySchema?: TBodySchema;
  readonly revalidate?: boolean;
  readonly handler: (
    ctx: ApiHandlerContext<
      TBodySchema extends z.ZodType ? z.output<TBodySchema> : unknown,
      TParams
    >,
  ) => Promise<unknown>;
}

export function defineApiHandler<
  TBodySchema extends z.ZodType | undefined = undefined,
  TParams = Record<string, string | string[]>,
>(opts: ApiHandlerOptions<TBodySchema, TParams>) {
  return async (
    request: NextRequest,
    routeContext?: { params?: Promise<TParams> | TParams },
  ) => {
    const start = performance.now();
    const authLevel = opts.auth ?? (opts.permission ? "required" : "none");

    try {
      const method = request.method.toUpperCase();
      const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(method);
      const clientIp =
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip")?.trim() ||
        "local";

      // 0. Per-IP burst rate limiting (defense-in-depth against flooding)
      const isAuthLogin = request.nextUrl.pathname.endsWith("/auth/login");
      const rateLimit = isAuthLogin
        ? checkRateLimit(`auth:${clientIp}`, 15, 60_000)
        : isMutation
          ? checkRateLimit(`mut:${clientIp}`, 60, 60_000)
          : checkRateLimit(`get:${clientIp}`, 180, 60_000);
      if (!rateLimit.allowed) {
        throw new RateLimitError(
          "Too many requests. Please wait before trying again.",
          rateLimit.retryAfterSeconds,
        );
      }

      // 0b. CSRF same-origin check for cookie-authenticated mutations
      const hasTokenHeader =
        Boolean(request.headers.get("authorization")?.startsWith("Bearer ")) ||
        Boolean(request.headers.get("x-api-key"));
      if (isMutation && !hasTokenHeader) {
        const host =
          request.headers.get("x-forwarded-host") || request.headers.get("host");
        if (
          !isSameOriginHost(
            request.headers.get("origin"),
            request.headers.get("referer"),
            host,
          )
        ) {
          throw new ForbiddenError("Cross-origin request blocked.");
        }
      }

      // 1. Authenticate user if required or optional
      let user: SessionUser | null = null;
      if (authLevel !== "none") {
        user = await getApiUser(request);
        if (authLevel === "required" && !user) {
          throw new UnauthorizedError("Authentication required. Provide a valid Bearer token or session cookie.");
        }
      }

      // 2. Authorize permission if specified
      if (opts.permission) {
        if (!user || !can(user.role, opts.permission)) {
          throw new ForbiddenError(`You do not have permission '${opts.permission}' to perform this action.`);
        }
      }

      // 3. Resolve params
      let params = {} as TParams;
      if (routeContext?.params) {
        params = await (routeContext.params instanceof Promise
          ? routeContext.params
          : Promise.resolve(routeContext.params));
      }

      // 4. Parse & validate body if schema provided
      let body: unknown = undefined;
      if (opts.bodySchema && isMutation) {
        let rawBody: unknown;
        const contentType = request.headers.get("content-type") ?? "";

        if (contentType.includes("application/json")) {
          try {
            rawBody = await request.json();
          } catch {
            throw new ValidationError("Malformed JSON in request body.");
          }
        } else if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
          const formData = await request.formData();
          const obj: Record<string, unknown> = {};
          formData.forEach((value, key) => {
            if (obj[key] === undefined) {
              obj[key] = value;
            } else if (Array.isArray(obj[key])) {
              (obj[key] as unknown[]).push(value);
            } else {
              obj[key] = [obj[key], value];
            }
          });
          rawBody = obj;
        }

        const parseResult = opts.bodySchema.safeParse(rawBody);
        if (!parseResult.success) {
          const fieldErrors: Record<string, string> = {};
          for (const issue of parseResult.error.issues) {
            const key = issue.path.join(".") || "_root";
            fieldErrors[key] ??= issue.message;
          }
          throw new ValidationError("Validation failed. Check the errors field.", fieldErrors);
        }
        body = parseResult.data;
      }

      // 5. Execute handler
      const result = await opts.handler({
        request,
        user,
        body: body as TBodySchema extends z.ZodType ? z.output<TBodySchema> : unknown,
        params,
        searchParams: request.nextUrl.searchParams,
      });

      // 6. Revalidate CMS if mutation requested it
      if (opts.revalidate) {
        revalidateCms();
      }

      const durationMs = Math.round(performance.now() - start);

      // If handler already returned a NextResponse, pass it through
      if (result instanceof Response) {
        return result;
      }

      return apiSuccess(result, {
        meta: { durationMs },
      });
    } catch (error: unknown) {
      return handleApiError(error);
    }
  };
}

function handleApiError(error: unknown): Response {
  if (error instanceof RateLimitError) {
    const res = apiError(error.message, {
      status: error.status,
      code: error.code,
      details: error.details,
    });
    res.headers.set("Retry-After", String(error.retryAfterSeconds));
    return res;
  }

  if (error instanceof ApiError) {
    return apiError(error.message, {
      status: error.status,
      code: error.code,
      details: error.details,
    });
  }

  // Drizzle / PostgreSQL driver errors
  const pg =
    (error as { cause?: { code?: string; constraint_name?: string } })?.cause ??
    (error as { code?: string; constraint_name?: string });

  if (pg?.code === "23505") {
    return apiError("Resource conflict: a record with these unique attributes already exists.", {
      status: 409,
      code: "UNIQUE_VIOLATION",
      details: pg.constraint_name ? { constraint: pg.constraint_name } : undefined,
    });
  }

  if (pg?.code === "23503") {
    return apiError("Cannot delete or update resource: it is referenced by other active entities.", {
      status: 409,
      code: "FOREIGN_KEY_VIOLATION",
      details: pg.constraint_name ? { constraint: pg.constraint_name } : undefined,
    });
  }

  const ref = randomUUID().slice(0, 8);
  console.error(`[api unhandled error ${ref}]`, error);

  return apiError(
    `An unexpected internal error occurred. If this persists, quote reference ${ref}.`,
    {
      status: 500,
      code: "INTERNAL_SERVER_ERROR",
      ref,
    },
  );
}