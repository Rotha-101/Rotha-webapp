import { eq } from "drizzle-orm";

import { RateLimitError, UnauthorizedError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { logAuditEvent } from "@/lib/audit/logger";
import {
  isLoginLocked,
  recordLoginAttempt,
  requestMeta,
  startSession,
} from "@/lib/auth/dal";
import { dummyHash, verifyPassword } from "@/lib/auth/password";
import { loginSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { users } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

const BAD_LOGIN = "That email and password do not match an active account.";
const LOCKED = "Too many failed sign-in attempts. Wait 15 minutes and try again.";

export const POST = defineApiHandler({
  auth: "none",
  bodySchema: loginSchema,
  async handler({ body }) {
    const email = body.email.trim().toLowerCase();
    const { password } = body;
    const { ip } = await requestMeta();

    if (await isLoginLocked(email, ip)) {
      await logAuditEvent({
        userName: email,
        action: "LOGIN",
        module: "auth",
        changeSummary: `Locked-out API sign-in attempt for ${email}`,
        status: "FAILED",
      });
      throw new RateLimitError(LOCKED, 900);
    }

    const [user] = await getDb().select().from(users).where(eq(users.email, email));
    const valid = await verifyPassword(
      password,
      user?.passwordHash ?? (await dummyHash()),
    );

    if (!user || !valid || !user.isActive) {
      await recordLoginAttempt(email, ip, false);
      await logAuditEvent({
        userName: email,
        action: "LOGIN",
        module: "auth",
        changeSummary: `Failed API sign-in attempt for ${email}`,
        status: "FAILED",
      });
      throw new UnauthorizedError(BAD_LOGIN);
    }

    await recordLoginAttempt(email, ip, true);
    await getDb()
      .update(users)
      .set({ lastLoginAt: new Date() })
      .where(eq(users.id, user.id));

    const token = await startSession(user.id);

    await logAuditEvent({
      user: { id: user.id, name: user.name },
      action: "LOGIN",
      module: "auth",
      recordId: user.id,
      changeSummary: `User ${user.name} signed in via API`,
      status: "SUCCESS",
    });

    return {
      message: "Signed in successfully.",
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  },
});
