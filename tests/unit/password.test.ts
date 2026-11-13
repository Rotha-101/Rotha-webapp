import assert from "node:assert/strict";
import { it } from "node:test";

import { hashPassword, verifyPassword } from "@/lib/auth/password";

it("round-trips a password and rejects a wrong one", async () => {
  const hash = await hashPassword("correct horse battery");
  assert.match(hash, /^scrypt\$32768\$8\$1\$/);
  assert.equal(await verifyPassword("correct horse battery", hash), true);
  assert.equal(await verifyPassword("correct horse batterY", hash), false);
});

it("salts every hash", async () => {
  assert.notEqual(await hashPassword("same"), await hashPassword("same"));
});

it("rejects tampered or malformed hashes without throwing", async () => {
  const hash = await hashPassword("pw-123456789");
  const parts = hash.split("$");
  parts[5] = Buffer.from("x".repeat(64)).toString("base64");
  assert.equal(await verifyPassword("pw-123456789", parts.join("$")), false);
  assert.equal(await verifyPassword("pw-123456789", "bcrypt$whatever"), false);
  assert.equal(await verifyPassword("pw-123456789", "scrypt$0$8$1$a$b"), false);
});
