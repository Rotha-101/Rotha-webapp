import "server-only";

import { headers } from "next/headers";

import type { SessionUser } from "@/lib/auth/dal";
import { getDb } from "@/lib/db";
import { auditLogs } from "@/lib/db/schema";

export interface LogAuditOptions {
  user?: Pick<SessionUser, "id" | "name"> | null;
  userName?: string;
  action: string;
  module: string;
  recordId?: string | null;
  changeSummary: string;
  details?: Record<string, unknown> | null;
  status?: "SUCCESS" | "FAILED" | "DENIED";
  ip?: string;
  userAgent?: string;
}

/**
 * Appends an immutable record to `audit_logs`.
 * Non-blocking / fault-tolerant: failure to write the audit trail
 * is logged but does not abort the caller.
 */
export async function logAuditEvent(opts: LogAuditOptions): Promise<void> {
  try {
    let clientIp = opts.ip;
    let clientAgent = opts.userAgent;

    if (!clientIp || !clientAgent) {
      try {
        const h = await headers();
        clientIp ??=
          h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          h.get("x-real-ip") ||
          "127.0.0.1";
        clientAgent ??= h.get("user-agent") || undefined;
      } catch {
        // Headers not available outside request context
      }
    }

    const db = getDb();
    await db.insert(auditLogs).values({
      userId: opts.user?.id ?? null,
      userName: opts.user?.name ?? opts.userName ?? "System",
      action: opts.action,
      module: opts.module,
      recordId: opts.recordId ?? null,
      changeSummary: opts.changeSummary,
      details: opts.details ?? null,
      ip: clientIp ?? null,
      userAgent: clientAgent ?? null,
      status: opts.status ?? "SUCCESS",
    });
  } catch (err) {
    console.error("[audit_log_error]", err);
  }
}

