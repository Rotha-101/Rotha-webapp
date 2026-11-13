import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getTableColumns } from "drizzle-orm";

import * as d1 from "@/lib/db/schema.d1";

describe("Cloudflare D1 SQLite Schema", () => {
  it("exports all 28 core tables with valid SQLite column configurations", () => {
    const expectedTables = [
      "users",
      "media",
      "sessions",
      "loginAttempts",
      "auditLogs",
      "siteSettings",
      "projects",
      "experienceRoles",
      "testimonials",
      "faqItems",
      "techGroups",
      "techItems",
      "trustMarks",
      "articleCategories",
      "articles",
      "techNews",
      "tutorials",
      "tutorialChapters",
      "tutorialLessons",
      "courses",
      "courseChapters",
      "courseLessons",
      "courseEnrollments",
      "lessonProgress",
      "learningResources",
      "newsletterSubscribers",
      "comments",
      "researchPapers",
    ] as const;

    for (const tableName of expectedTables) {
      assert.ok(
        tableName in d1,
        `Expected table '${tableName}' to be exported from schema.d1.ts`,
      );

      const table = d1[tableName as keyof typeof d1];
      assert.ok(table, `Table '${tableName}' should not be null or undefined`);

      // Verify columns can be introspected without error
      const columns = getTableColumns(table as unknown as Parameters<typeof getTableColumns>[0]);
      assert.ok(columns.id, `Table '${tableName}' should have an 'id' primary key column`);
    }
  });

  it("verifies enums and storage kinds are SQLite compatible", () => {
    assert.deepEqual(d1.USER_ROLES, ["admin", "editor"]);
    assert.ok(d1.STORAGE_KINDS.includes("r2"));
    assert.ok(d1.STORAGE_KINDS.includes("local"));
    assert.ok(d1.STORAGE_KINDS.includes("blob"));
  });
});

