import { eq } from "drizzle-orm";

import { UnauthorizedError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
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
    const { email, password } = body;
    const { ip } = await requestMeta();

    if (await isLoginLocked(email, ip)) {
      throw new UnauthorizedError(LOCKED);
    }

    const [user] = await getDb().select().from(users).where(eq(users.email, email));
    const valid = await verifyPassword(
      password,
      user?.passwordHash ?? (await dummyHash()),
    );

    if (!user || !valid || !user.isActive) {
      await recordLoginAttempt(email, ip, false);
      throw new UnauthorizedError(BAD_LOGIN);
    }

    await recordLoginAttempt(email, ip, true);
    await getDb()
      .update(users)
      .set({ lastLoginAt: new Date() })
      .where(eq(users.id, user.id));

    const token = await startSession(user.id);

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
