import assert from "node:assert/strict";

import {
  formatDuration,
  formatMonth,
  formatRange,
  monthsBetween,
} from "../src/lib/duration.ts";

const now = new Date();

// Roles on Chea Rotha's CV, computed the way the experience cards and
// /llms.txt compute them (inclusive of both endpoint months).
assert.equal(monthsBetween("2024-01", "2025-02", now), 14);
assert.equal(formatDuration(14), "1 yr 2 mos");
assert.equal(monthsBetween("2025-02", "2025-10", now), 9);
assert.equal(formatDuration(9), "9 mos");

// Recomputed from the clock so this keeps asserting something real instead of
// rotting into a frozen literal. Current role began 2025-12.
const expectedCurrentMonths =
  (now.getUTCFullYear() - 2025) * 12 + (now.getUTCMonth() + 1 - 12) + 1;
assert.equal(monthsBetween("2025-12", "present", now), expectedCurrentMonths);

// Staleness alarm: within 36 months of start
assert.ok(
  expectedCurrentMonths < 36,
  `the current role is ${expectedCurrentMonths} months old — revisit the copy, then move this bound`,
);

assert.equal(formatMonth("2025-12"), "Dec 2025");
assert.equal(formatMonth("2024-01"), "Jan 2024");
assert.equal(formatDuration(0), "0 mos");
assert.equal(formatDuration(1), "1 mo");
assert.equal(formatDuration(12), "1 yr");
assert.equal(formatDuration(13), "1 yr 1 mo");
assert.equal(
  formatRange("2025-02", "2025-10", now),
  "Feb 2025 – Oct 2025 · 9 mos",
);
assert.match(formatRange("2025-12", "present", now), /^Dec 2025 – Present · /);

console.log(
  `check-duration: OK (current role = ${formatDuration(expectedCurrentMonths)})`,
);
console.log(`  schniectech            ${formatRange("2025-12", "present", now)}`);
console.log(`  ministry of planning   ${formatRange("2025-02", "2025-10", now)}`);
console.log(`  sunrise institute      ${formatRange("2024-01", "2025-02", now)}`);
