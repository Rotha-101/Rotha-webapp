import assert from "node:assert/strict";
import { it } from "node:test";

import { problems, projects } from "../../scripts/db/seed-data";

// If a schema is tightened beyond what the shipped content satisfies, the seed
// would refuse to run on a fresh database. This catches it without one.
it("every src/content record passes its CMS schema", () => {
  assert.deepEqual(problems, []);
});

it("exactly one seeded project is featured", () => {
  assert.equal(projects.filter((p) => p.featured).length, 1);
});
