import "server-only";

import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

export type Db = PostgresJsDatabase<typeof schema>;

// One pool per server instance. Kept on globalThis so `next dev` hot reloads
// reuse it instead of leaking a pool per edit.
const globalForDb = globalThis as unknown as { __cmsDb?: Db };

export function getDb(): Db {
  if (globalForDb.__cmsDb) return globalForDb.__cmsDb;

  const url = process.env.DATABASE_URL;
  // Fail loudly, never fall back to src/content: a silent fallback would ship
  // stale copy from a build that could not reach the database.
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. The site renders from the CMS database — locally run `npm run db:up && npm run db:migrate && npm run db:seed` with .env.local from .env.example; on Vercel connect the Neon integration.",
    );
  }

  const client = postgres(url, {
    // Serverless functions each hold their own pool; keep it small and let
    // Neon's pooler (pgbouncer, hence prepare: false) fan in.
    max: process.env.VERCEL ? 1 : 5,
    prepare: false,
    idle_timeout: 20,
    onnotice: () => {},
  });
  const db = drizzle(client, { schema });
  globalForDb.__cmsDb = db;
  return db;
}
