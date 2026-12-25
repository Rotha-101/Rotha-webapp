import { eq } from "drizzle-orm";

import { logAuditEvent } from "@/lib/audit/logger";
import { defineApiHandler } from "@/lib/api/handler";
import { endSession } from "@/lib/auth/dal";
import { getDb } from "@/lib/db";
import { sessions } from "@/lib/db/schema";

export const dynamic = "force-dynamic";

export const POST = defineApiHandler({
  auth: "optional",
  async handler({ user }) {
    // Revoke the session whether it came from Bearer token, x-api-key, or cookie.
    if (user) {
      await getDb().delete(sessions).where(eq(sessions.id, user.sessionId));
      await logAuditEvent({
        user,
        action: "LOGOUT",
        module: "auth",
        recordId: user.id,
        changeSummary: `User ${user.name} signed out via API`,
        status: "SUCCESS",
      });
    }
    await endSession();
    return { message: "Signed out successfully." };
  },
});
