// Creates the first admin account from ADMIN_EMAIL / ADMIN_PASSWORD /
// ADMIN_NAME (read from .env.local or the shell). Everyone after that is
// created from the admin UI.
//
//   npm run db:create-admin                      refuses if the email exists
//   npm run db:create-admin -- --reset-password  resets that admin's password
//   ... -- --role=editor                         (used by the e2e setup)
import { eq } from "drizzle-orm";

import { hashPassword } from "@/lib/auth/password";
import { PASSWORD_MIN } from "@/lib/cms/schemas";
import { sessions, users } from "@/lib/db/schema";

import { connect } from "./connect";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";
const name = process.env.ADMIN_NAME?.trim() || "Admin";
const resetPassword = process.argv.includes("--reset-password");
const roleArg = process.argv.find((a) => a.startsWith("--role="))?.slice(7);
const role = roleArg === "editor" ? "editor" : "admin";

if (!email || !email.includes("@")) {
  console.error("create-admin: set ADMIN_EMAIL (in .env.local or the shell).");
  process.exit(1);
}
if (password.length < PASSWORD_MIN) {
  console.error(`create-admin: ADMIN_PASSWORD must be at least ${PASSWORD_MIN} characters.`);
  process.exit(1);
}

const { db, close } = connect();
try {
  const [existing] = await db.select().from(users).where(eq(users.email, email));
  const passwordHash = await hashPassword(password);

  if (existing && !resetPassword) {
    console.error(`create-admin: ${email} already exists. Pass --reset-password to reset it.`);
    process.exitCode = 1;
  } else if (existing) {
    await db.transaction(async (tx) => {
      await tx
        .update(users)
        .set({ passwordHash, isActive: true, passwordChangedAt: new Date(), updatedAt: new Date() })
        .where(eq(users.id, existing.id));
      // A reset password must end every session opened with the old one.
      await tx.delete(sessions).where(eq(sessions.userId, existing.id));
    });
    console.log(`create-admin: password reset for ${email}.`);
  } else {
    await db.insert(users).values({ email, name, role, passwordHash });
    console.log(`create-admin: created ${role} ${email}.`);
  }
} finally {
  await close();
}
