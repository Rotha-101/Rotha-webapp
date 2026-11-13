"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import { logAuditEvent } from "@/lib/audit/logger";
import {
  endOtherSessions,
  endSession,
  getCurrentUser,
  isLoginLocked,
  recordLoginAttempt,
  requestMeta,
  safeNext,
  startSession,
} from "@/lib/auth/dal";
import { dummyHash, verifyPassword } from "@/lib/auth/password";
import { failure, type ActionState } from "@/lib/cms/action-state";
import { defineAction } from "@/lib/cms/define-action";
import { formDataToObject } from "@/lib/cms/form-data";
import { loginSchema } from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { users } from "@/lib/db/schema";

// One message for every failure: a different reply for "unknown email" would
// tell an attacker which addresses have accounts.
const BAD_LOGIN = "That email and password do not match an active account.";
const LOCKED = "Too many failed sign-in attempts. Wait 15 minutes and try again.";

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[issue.path.join(".")] ??= issue.message;
    return failure("Enter your email and password.", { fieldErrors });
  }
  const { email, password } = parsed.data;
  const { ip } = await requestMeta();

  if (await isLoginLocked(email, ip)) return failure(LOCKED);

  const [user] = await getDb().select().from(users).where(eq(users.email, email));
  // Always run one scrypt verification, so the response time does not reveal
  // whether the account exists.
  const valid = await verifyPassword(password, user?.passwordHash ?? (await dummyHash()));

  if (!user || !valid || !user.isActive) {
    await recordLoginAttempt(email, ip, false);
    await logAuditEvent({
      userName: email,
      action: "LOGIN",
      module: "auth",
      changeSummary: `Failed sign-in attempt for ${email}`,
      status: "FAILED",
      ip,
    });
    return failure(BAD_LOGIN);
  }

  await recordLoginAttempt(email, ip, true);
  await getDb().update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
  await startSession(user.id);
  await logAuditEvent({
    user: { id: user.id, name: user.name },
    action: "LOGIN",
    module: "auth",
    recordId: user.id,
    changeSummary: `User ${user.name} (${user.email}) signed in`,
    status: "SUCCESS",
    ip,
  });
  redirect(safeNext(formData.get("next")));
}

export async function logout(): Promise<void> {
  const currentUser = await getCurrentUser();
  if (currentUser) {
    await logAuditEvent({
      user: currentUser,
      action: "LOGOUT",
      module: "auth",
      recordId: currentUser.id,
      changeSummary: `User ${currentUser.name} signed out`,
      status: "SUCCESS",
    });
  }
  await endSession();
  redirect("/admin/login");
}

export const signOutOtherSessions = defineAction({
  permission: "account:self",
  revalidate: false,
  async run({ user }) {
    const n = await endOtherSessions(user);
    return n === 0
      ? "No other sessions were open."
      : `Signed out ${n} other session${n === 1 ? "" : "s"}.`;
  },
});
