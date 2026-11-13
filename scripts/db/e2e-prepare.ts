// Resets the e2e database to a known state before every Playwright run:
// migrate → wipe → seed from src/content → create the three test accounts.
// Never touches the dev database: it requires E2E_DATABASE_URL and refuses to
// run unless that database's name contains "e2e".
import { rm } from "node:fs/promises";

import nextEnv from "@next/env";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

import { hashPassword } from "@/lib/auth/password";
import { users } from "@/lib/db/schema";

import { E2E_USERS } from "../../e2e/fixtures/users";

nextEnv.loadEnvConfig(process.cwd());

const e2eUrl = process.env.E2E_DATABASE_URL;
if (!e2eUrl) throw new Error("E2E_DATABASE_URL is not set (see .env.example).");
if (!/e2e/i.test(new URL(e2eUrl).pathname)) {
  throw new Error("E2E_DATABASE_URL must name a database containing 'e2e' — the e2e run wipes it.");
}

// Everything below (and the seed it imports) uses the e2e database and a
// separate local upload directory.
process.env.DATABASE_URL = e2eUrl;
process.env.UPLOADS_DIR = ".uploads-e2e";
process.env.BLOB_READ_WRITE_TOKEN = "";

const client = postgres(e2eUrl, { max: 1, onnotice: () => {} });
const db = drizzle(client);
try {
  await migrate(db, { migrationsFolder: "drizzle" });
  await db.execute(sql`TRUNCATE users, sessions, login_attempts, tech_items, tech_groups, trust_marks, faq_items,
    testimonials, experience_roles, projects, site_settings, media CASCADE`);
  await rm(".uploads-e2e", { recursive: true, force: true });
  console.log("e2e: database migrated and wiped.");
} finally {
  await client.end({ timeout: 5 });
}

await import("./seed");

const users2 = postgres(e2eUrl, { max: 1, onnotice: () => {} });
try {
  const udb = drizzle(users2);
  for (const u of Object.values(E2E_USERS)) {
    await udb.insert(users).values({ email: u.email, name: u.name, role: u.role, passwordHash: await hashPassword(u.password) });
  }
  console.log(`e2e: created ${Object.keys(E2E_USERS).length} test accounts.`);
} finally {
  await users2.end({ timeout: 5 });
}
