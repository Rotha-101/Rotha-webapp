import "server-only";

import { randomUUID } from "node:crypto";

import { redirect, unstable_rethrow } from "next/navigation";
import type { z } from "zod";

import { getCurrentUser, renewSessionIfNeeded, type SessionUser } from "@/lib/auth/dal";
import { can, type Permission } from "@/lib/auth/permissions";
import { failure, success, type ActionState, type FormAction } from "@/lib/cms/action-state";
import { formDataToObject } from "@/lib/cms/form-data";
import { revalidateCms } from "@/lib/cms/revalidate";
import { ApiError } from "@/lib/api/errors";
import { logAuditEvent } from "@/lib/audit/logger";

/** Thrown by mutations for a user-facing failure that is not a field error. */
export class ActionError extends Error {
  constructor(
    message: string,
    readonly extra: Parameters<typeof failure>[1] = {},
  ) {
    super(message);
  }
}

/** Thrown when an edit form was opened before someone else saved. */
export class ConcurrencyError extends ActionError {
  constructor() {
    super("This item was changed by someone else since you opened it. Reload the page to see their version, then reapply your edit.");
  }
}

type Ctx<T> = { user: SessionUser; data: T; formData: FormData };

/** A success message, or a page to go to (e.g. a newly created item's edit
 *  page). Redirecting happens after revalidation, so it cannot be skipped. */
type Outcome =
  | string
  | void
  | { readonly redirectTo: string }
  | { readonly message: string; readonly data: unknown };

/**
 * Every admin mutation goes through here, in this order:
 *   1. authenticate + authorise (the real security gate — proxy.ts and the
 *      page checks are conveniences),
 *   2. parse FormData and validate with zod → inline field errors,
 *   3. run the mutation,
 *   4. revalidate the public site (unless the action opts out),
 *   5. map database errors to readable messages; anything unexpected is
 *      logged with a reference the user can quote.
 * redirect()/notFound() thrown inside `run` propagate untouched — but
 * prefer returning { redirectTo } so revalidation runs first.
 */
export function defineAction<S extends z.ZodType | undefined = undefined>(opts: {
  permission: Permission;
  schema?: S;
  revalidate?: boolean;
  run: (ctx: Ctx<S extends z.ZodType ? z.output<S> : undefined>) => Promise<Outcome>;
}): FormAction {
  type Data = S extends z.ZodType ? z.output<S> : undefined;
  return async (_prev: ActionState, formData: FormData): Promise<ActionState> => {
    const user = await getCurrentUser();
    if (!user) return failure("Your session has ended. Sign in again to continue.");
    if (!can(user.role, opts.permission)) {
      await logAuditEvent({
        user,
        action: "PERMISSION_DENIED",
        module: opts.permission.split(":")[0],
        changeSummary: `Attempted action requiring ${opts.permission}`,
        status: "DENIED",
      });
      return failure("You do not have permission to do that.");
    }

    let data: unknown;
    if (opts.schema) {
      const parsed = opts.schema.safeParse(formDataToObject(formData));
      if (!parsed.success) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path.join(".") || "_form";
          fieldErrors[key] ??= issue.message;
        }
        const n = Object.keys(fieldErrors).length;
        return failure(`Fix ${n === 1 ? "the highlighted field" : `the ${n} highlighted fields`} and try again.`, {
          fieldErrors,
        });
      }
      data = parsed.data;
    }

    let outcome: Outcome;
    try {
      await renewSessionIfNeeded(user);
      outcome = await opts.run({ user, data: data as Data, formData });
    } catch (error) {
      unstable_rethrow(error);
      return mapError(error);
    }

    const summary = outcome && typeof outcome === "object"
      ? ("message" in outcome ? outcome.message : "Updated")
      : (typeof outcome === "string" ? outcome : "Saved");

    await logAuditEvent({
      user,
      action: opts.permission.includes("delete")
        ? "DELETE"
        : opts.permission.includes("write")
        ? "SAVE"
        : "UPDATE",
      module: opts.permission.split(":")[0],
      changeSummary: String(summary),
      status: "SUCCESS",
    });

    if (opts.revalidate !== false) revalidateCms();
    if (outcome && typeof outcome === "object") {
      if ("redirectTo" in outcome) redirect(outcome.redirectTo);
      return success(outcome.message, outcome.data);
    }
    return success(outcome || "Saved.");
  };
}

function mapError(error: unknown): ActionState {
  if (error instanceof ActionError) return failure(error.message, error.extra);
  if (error instanceof ApiError) {
    const extra = error.details && typeof error.details === "object"
      ? { fieldErrors: error.details as Record<string, string> }
      : {};
    return failure(error.message, extra);
  }

  // Drizzle wraps driver errors; the Postgres code lives on the cause.
  const errObj = (error as { cause?: { code?: string; constraint_name?: string; message?: string } })?.cause ??
    (error as { code?: string; constraint_name?: string; message?: string });
  const code = errObj?.code;
  const message = errObj?.message ?? (error instanceof Error ? error.message : "");

  if (code === "23505" || message.includes("UNIQUE constraint failed")) {
    const isEmail = errObj?.constraint_name?.includes("email") || message.includes("email");
    return failure("That already exists.", isEmail ? { fieldErrors: { email: "An account with this email already exists." } } : {});
  }
  if (code === "23503" || message.includes("FOREIGN KEY constraint failed")) {
    return failure("This is still in use elsewhere, so it cannot be removed.");
  }

  const ref = randomUUID().slice(0, 8);
  console.error(`[cms action ${ref}]`, error);
  return failure(`Something went wrong and nothing was saved. If it keeps happening, quote reference ${ref}.`);
}
