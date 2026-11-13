import assert from "node:assert/strict";
import { it } from "node:test";

import { can, capabilitiesFor, type Permission } from "@/lib/auth/permissions";

const EXPECTED: Record<Permission, { editor: boolean; admin: boolean }> = {
  "content:write": { editor: true, admin: true },
  "media:write": { editor: true, admin: true },
  "account:self": { editor: true, admin: true },
  "content:delete": { editor: false, admin: true },
  "media:delete": { editor: false, admin: true },
  "settings:write": { editor: false, admin: true },
  "users:manage": { editor: false, admin: true },
};

it("matches the documented permission matrix", () => {
  for (const [permission, roles] of Object.entries(EXPECTED) as [Permission, { editor: boolean; admin: boolean }][]) {
    assert.equal(can("editor", permission), roles.editor, `editor ${permission}`);
    assert.equal(can("admin", permission), roles.admin, `admin ${permission}`);
  }
});

it("denies an unknown role everything", () => {
  assert.equal(can("guest" as never, "content:write"), false);
});

it("capabilitiesFor mirrors can()", () => {
  const caps = capabilitiesFor("editor");
  assert.equal(caps["content:delete"], false);
  assert.equal(caps["content:write"], true);
});
