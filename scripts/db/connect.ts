import nextEnv from "@next/env";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/lib/db/schema";

// Scripts load .env.local exactly like `next dev` does, then open one short-
// lived connection. DATABASE_URL may be overridden on the command line (the
// e2e setup points it at the e2e database).
nextEnv.loadEnvConfig(process.cwd());

export function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and run `npm run db:up`.",
    );
  }
  const client = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
  const db = drizzle(client, { schema });
  return { db, close: () => client.end({ timeout: 5 }) };
}

export type ScriptDb = ReturnType<typeof connect>["db"];
