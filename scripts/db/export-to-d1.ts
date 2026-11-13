import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { sql } from "drizzle-orm";

import { connect } from "./connect";

// Exports all 28 database tables from PostgreSQL to Cloudflare D1 (SQLite) format.
// Formats native arrays and jsonb objects as JSON strings, dates as millisecond timestamps,
// and booleans as 0/1 integers.

const TABLES_IN_DEPENDENCY_ORDER = [
  "users",
  "media",
  "sessions",
  "login_attempts",
  "audit_logs",
  "site_settings",
  "projects",
  "experience_roles",
  "testimonials",
  "faq_items",
  "tech_groups",
  "tech_items",
  "trust_marks",
  "article_categories",
  "articles",
  "tech_news",
  "tutorials",
  "tutorial_chapters",
  "tutorial_lessons",
  "courses",
  "course_chapters",
  "course_lessons",
  "course_enrollments",
  "lesson_progress",
  "learning_resources",
  "newsletter_subscribers",
  "comments",
  "research_papers",
] as const;

function formatSqlValue(val: unknown, colName?: string): string {
  if (val === null || val === undefined) return "NULL";
  if (typeof val === "boolean") return val ? "1" : "0";
  if (typeof val === "number") return Number.isFinite(val) ? String(val) : "NULL";
  if (val instanceof Date) return String(val.getTime());
  if (typeof val === "string") {
    // If it's a timestamp column, format as millisecond integer for SQLite integer timestamp_ms mode
    if (
      colName &&
      (colName.endsWith("_at") || colName === "created_at" || colName === "updated_at")
    ) {
      const parsed = Date.parse(val);
      if (!Number.isNaN(parsed)) return String(parsed);
    }
    return `'${val.replace(/'/g, "''")}'`;
  }
  if (typeof val === "object") {
    const jsonStr = JSON.stringify(val);
    return `'${jsonStr.replace(/'/g, "''")}'`;
  }
  return `'${String(val).replace(/'/g, "''")}'`;
}

async function exportToD1() {
  console.log("🚀 Starting PostgreSQL to Cloudflare D1 data extraction...");
  const { db, close } = connect();
  const sqlStatements: string[] = [
    "-- Cloudflare D1 Data Export",
    `-- Generated on ${new Date().toISOString()}`,
    "PRAGMA foreign_keys = OFF;",
    "BEGIN TRANSACTION;",
    "",
  ];

  let totalRows = 0;
  const tableSummary: Record<string, number> = {};

  for (const tableName of TABLES_IN_DEPENDENCY_ORDER) {
    try {
      const rows = await db.execute<Record<string, unknown>>(
        sql.raw(`SELECT * FROM "${tableName}"`)
      );

      const count = rows.length;
      tableSummary[tableName] = count;
      totalRows += count;

      if (count === 0) continue;

      sqlStatements.push(`-- Table: ${tableName} (${count} rows)`);

      for (const row of rows) {
        const columns = Object.keys(row);
        const colList = columns.map((c) => `\`${c}\``).join(", ");
        const valList = columns.map((c) => formatSqlValue(row[c], c)).join(", ");
        sqlStatements.push(
          `INSERT OR REPLACE INTO \`${tableName}\` (${colList}) VALUES (${valList});`
        );
      }
      sqlStatements.push("");
    } catch (err) {
      console.warn(`⚠️ Note on table '${tableName}': ${(err as Error).message}`);
    }
  }

  sqlStatements.push("COMMIT;");
  sqlStatements.push("PRAGMA foreign_keys = ON;");
  sqlStatements.push("");

  const outPath = resolve(process.cwd(), "drizzle/d1/seed.sql");
  writeFileSync(outPath, sqlStatements.join("\n"), "utf8");

  console.log("\n📊 Export Summary:");
  for (const [table, count] of Object.entries(tableSummary)) {
    if (count > 0) {
      console.log(`  ✓ ${table.padEnd(25)}: ${count} rows`);
    }
  }

  console.log(`\n🎉 Extracted ${totalRows} total rows successfully into:`);
  console.log(`   ${outPath}`);
  console.log("\n💡 Next steps to apply to Cloudflare D1:");
  console.log("   1. Create D1 database:");
  console.log("      npx wrangler d1 create chearotha-prod-d1");
  console.log("   2. Run Schema DDL:");
  console.log("      npx wrangler d1 execute chearotha-prod-d1 --file=drizzle/d1/0000_familiar_ben_grimm.sql");
  console.log("   3. Run Seed Data:");
  console.log("      npx wrangler d1 execute chearotha-prod-d1 --file=drizzle/d1/seed.sql");

  await close();
}

exportToD1()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Export failed:", err);
    process.exit(1);
  });
