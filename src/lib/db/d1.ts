import "server-only";

import { drizzle } from "drizzle-orm/d1";

import * as schema from "./schema.d1";

export type D1Db = ReturnType<typeof drizzle<typeof schema>>;

/**
 * Interface representing the Cloudflare D1Database binding
 * injected by Cloudflare Workers at runtime.
 */
export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  dump(): Promise<ArrayBuffer>;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
  exec(query: string): Promise<D1ExecResult>;
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(colName?: string): Promise<T | null>;
  run(): Promise<D1Result>;
  all<T = unknown>(): Promise<D1Result<T>>;
  raw<T = unknown>(): Promise<T[]>;
}

export interface D1Result<T = unknown> {
  results: T[];
  success: boolean;
  meta: {
    duration: number;
    rows_read: number;
    rows_written: number;
  };
}

export interface D1ExecResult {
  count: number;
  duration: number;
}

// Global cache for D1 client instance during execution
const globalForD1 = globalThis as unknown as { __cmsD1Db?: D1Db };

/**
 * Returns a typed Drizzle ORM instance bound to Cloudflare D1.
 * Works seamlessly inside Cloudflare Workers or Miniflare environments.
 */
export function getD1Db(d1Binding?: D1Database): D1Db {
  if (globalForD1.__cmsD1Db) return globalForD1.__cmsD1Db;

  const binding =
    d1Binding ??
    (globalThis as unknown as { DB?: D1Database }).DB ??
    (process.env as unknown as { DB?: D1Database }).DB;

  if (!binding) {
    throw new Error(
      "Cloudflare D1 database binding (DB) is not available in the current runtime. " +
        "Configure 'd1_databases' in wrangler.jsonc or pass the binding explicitly.",
    );
  }

  const db = drizzle(binding as Parameters<typeof drizzle>[0], { schema });
  globalForD1.__cmsD1Db = db;
  return db;
}

