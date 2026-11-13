import "server-only";

import { and, eq, sql, type Column, type SQL } from "drizzle-orm";
import type { PgColumn } from "drizzle-orm/pg-core";

import { ConcurrencyError } from "@/lib/cms/define-action";
import type { Db } from "@/lib/db";
import * as t from "@/lib/db/schema";

// Ordering and versioning helpers shared by every content list.

export const SORTABLE = {
  projects: t.projects,
  experience: t.experienceRoles,
  testimonials: t.testimonials,
  faq: t.faqItems,
  techGroups: t.techGroups,
  techItems: t.techItems,
  trust: t.trustMarks,
} as const;

export type SortableEntity = keyof typeof SORTABLE;
type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/** Scope for lists ordered within a parent (tech items within their group). */
async function scopeOf(tx: Tx, entity: SortableEntity, id: string): Promise<SQL> {
  if (entity !== "techItems") return sql`TRUE`;
  const [row] = await tx.select({ groupId: t.techItems.groupId }).from(t.techItems).where(eq(t.techItems.id, id));
  return row ? sql`group_id = ${row.groupId}` : sql`FALSE`;
}

/**
 * Moves a row one place up or down by renumbering its whole list 0..n-1 in a
 * transaction — swapping two numbers alone would misbehave if two rows ever
 * shared a sort_order. Returns the new 1-based position and the list length.
 */
export async function moveRow(
  db: Db,
  entity: SortableEntity,
  id: string,
  direction: "up" | "down",
): Promise<{ position: number; total: number } | null> {
  const table = SORTABLE[entity];
  return db.transaction(async (tx) => {
    const scope = await scopeOf(tx, entity, id);
    // Standard ANSI SQL ORDER BY: works on both PostgreSQL and SQLite / Cloudflare D1
    // (SQLite handles transaction serialization at WAL level and rejects FOR UPDATE).
    const rows = await tx.execute<{ id: string }>(
      sql`SELECT id FROM ${table} WHERE ${scope} ORDER BY sort_order, created_at`,
    );
    const ids = [...rows].map((r) => r.id);
    const from = ids.indexOf(id);
    if (from === -1) return null;
    const to = direction === "up" ? from - 1 : from + 1;
    if (to < 0 || to >= ids.length) return { position: from + 1, total: ids.length };
    [ids[from], ids[to]] = [ids[to], ids[from]];
    for (const [index, rowId] of ids.entries()) {
      await tx.execute(sql`UPDATE ${table} SET sort_order = ${index} WHERE id = ${rowId}`);
    }
    return { position: to + 1, total: ids.length };
  });
}

/** sort_order for a new row: the end of its list. */
export async function nextSortOrder(db: Db | Tx, entity: SortableEntity, scope: SQL = sql`TRUE`): Promise<number> {
  const table = SORTABLE[entity];
  const [row] = await db.execute<{ next: number }>(
    sql`SELECT COALESCE(MAX(sort_order) + 1, 0) AS next FROM ${table} WHERE ${scope}`,
  );
  return Number(row?.next ?? 0);
}

/**
 * The optimistic-concurrency condition: the row still has the updated_at the
 * edit form was opened with.
 * - PostgreSQL stores microseconds, so we compare at millisecond precision via date_trunc.
 * - Cloudflare D1 / SQLite stores millisecond timestamps or ISO strings.
 */
export function sameVersion(column: PgColumn | Column, openedAt: string): SQL {
  const col = column as Column & { columnType?: string };
  if (col.columnType?.startsWith("SQLite")) {
    return sql`${column} = ${new Date(openedAt).getTime()}`;
  }
  return sql`date_trunc('milliseconds', ${column}) = ${new Date(openedAt).toISOString()}::timestamptz`;
}

/** Runs an UPDATE … RETURNING and throws if it matched nothing because
 *  someone saved in between. */
export async function updateVersioned<T>(
  run: () => Promise<T[]>,
): Promise<T> {
  const rows = await run();
  if (!rows.length) throw new ConcurrencyError();
  return rows[0];
}

export const byIdAndVersion = (
  idColumn: PgColumn | Column,
  versionColumn: PgColumn | Column,
  id: string,
  openedAt: string,
) => and(eq(idColumn as Column, id), sameVersion(versionColumn, openedAt));
