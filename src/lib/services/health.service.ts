import "server-only";

import { sql } from "drizzle-orm";

import { getDb } from "@/lib/db";
import { getStorage } from "@/lib/media/storage";

export interface HealthCheckResult {
  readonly status: "healthy" | "degraded" | "unhealthy";
  readonly timestamp: string;
  readonly uptimeSeconds: number;
  readonly database: {
    readonly status: "connected" | "error";
    readonly latencyMs?: number;
    readonly error?: string;
  };
  readonly storage: {
    readonly kind: "r2" | "blob" | "local";
    readonly status: "ready" | "error";
  };
  readonly system: {
    readonly nodeVersion: string;
    readonly memoryUsageMb: {
      readonly rss: number;
      readonly heapTotal: number;
      readonly heapUsed: number;
    };
    readonly environment: string;
  };
}

export async function checkSystemHealth(): Promise<HealthCheckResult> {
  const timestamp = new Date().toISOString();
  const uptimeSeconds = Math.round(process.uptime());
  const mem = process.memoryUsage();

  let dbStatus: "connected" | "error" = "connected";
  let dbLatencyMs: number | undefined;
  let dbError: string | undefined;

  const dbStart = performance.now();
  try {
    const db = getDb();
    await db.execute(sql`SELECT 1`);
    dbLatencyMs = Math.round(performance.now() - dbStart);
  } catch (err) {
    dbStatus = "error";
    dbError = err instanceof Error ? err.message : String(err);
  }

  let storageStatus: "ready" | "error" = "ready";
  let storageKind: "r2" | "blob" | "local" = "local";
  try {
    const storage = getStorage();
    storageKind = storage.kind;
  } catch {
    storageStatus = "error";
  }

  const isHealthy = dbStatus === "connected" && storageStatus === "ready";
  const isDegraded = dbStatus === "connected" && storageStatus === "error";

  return {
    status: isHealthy ? "healthy" : isDegraded ? "degraded" : "unhealthy",
    timestamp,
    uptimeSeconds,
    database: {
      status: dbStatus,
      ...(dbLatencyMs !== undefined ? { latencyMs: dbLatencyMs } : {}),
      ...(dbError ? { error: dbError } : {}),
    },
    storage: {
      kind: storageKind,
      status: storageStatus,
    },
    system: {
      nodeVersion: process.version,
      memoryUsageMb: {
        rss: Math.round(mem.rss / (1024 * 1024)),
        heapTotal: Math.round(mem.heapTotal / (1024 * 1024)),
        heapUsed: Math.round(mem.heapUsed / (1024 * 1024)),
      },
      environment: process.env.NODE_ENV || "development",
    },
  };
}
