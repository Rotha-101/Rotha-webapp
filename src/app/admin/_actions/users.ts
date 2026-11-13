"use server";

import { and, eq, ne } from "drizzle-orm";

import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { ActionError, defineAction } from "@/lib/cms/define-action";
import {
  accountSchema,
  changePasswordSchema,
  resetPasswordSchema,
  userCreateSchema,
  userUpdateSchema,
} from "@/lib/cms/schemas";
import { idOnlySchema } from "@/lib/cms/versioning";
import { getDb } from "@/lib/db";
import { sessions, users } from "@/lib/db/schema";
import { usersService } from "@/lib/services/users.service";

// User management changes nothing on the public site: revalidate: false.
// Guards: nobody can remove the last active admin, and an admin cannot
// demote, deactivate or delete themselves (they would lock themselves out
// mid-action). Deactivating or resetting a password ends that user's sessions.

export const createUser = defineAction({
  permission: "users:manage",
  schema: userCreateSchema,
  revalidate: false,
  async run({ data }) {
    const row = await usersService.createUser(data);
    return { redirectTo: `/admin/users/${row.id}?status=created` };
  },
});

export const updateUser = defineAction({
  permission: "users:manage",
  schema: userUpdateSchema.extend(idOnlySchema.shape),
  revalidate: false,
  async run({ user, data }) {
    const row = await usersService.updateUser(data.id, data, user);
    return row.isActive ? "User saved." : "User saved and signed out everywhere.";
  },
});

export const resetUserPassword = defineAction({
  permission: "users:manage",
  schema: resetPasswordSchema.extend(idOnlySchema.shape),
  revalidate: false,
  async run({ user, data }) {
    const res = await usersService.resetPassword(data.id, data, user);
    return `${res.message} Share the new password with them securely.`;
  },
});

export const deleteUser = defineAction({
  permission: "users:manage",
  schema: idOnlySchema,
  revalidate: false,
  async run({ user, data }) {
    await usersService.deleteUser(data.id, user);
    return { redirectTo: "/admin/users?status=deleted" };
  },
});

// ---------------------------------------------------------------- account

export const updateAccount = defineAction({
  permission: "account:self",
  schema: accountSchema,
  revalidate: false,
  async run({ user, data }) {
    await getDb()
      .update(users)
      .set({ name: data.name, email: data.email, updatedAt: new Date() })
      .where(eq(users.id, user.id));
    return "Account details saved.";
  },
});

export const changePassword = defineAction({
  permission: "account:self",
  schema: changePasswordSchema,
  revalidate: false,
  async run({ user, data }) {
    const [row] = await getDb()
      .select({ hash: users.passwordHash })
      .from(users)
      .where(eq(users.id, user.id));
    if (!row || !(await verifyPassword(data.currentPassword, row.hash))) {
      throw new ActionError("Your current password is not correct.", {
        fieldErrors: { currentPassword: "This is not your current password." },
      });
    }
    const passwordHash = await hashPassword(data.newPassword);
    await getDb().transaction(async (tx) => {
      await tx
        .update(users)
        .set({ passwordHash, passwordChangedAt: new Date(), updatedAt: new Date() })
        .where(eq(users.id, user.id));
      // Every other session was opened with the old password.
      await tx
        .delete(sessions)
        .where(and(eq(sessions.userId, user.id), ne(sessions.id, user.sessionId)));
    });
    return "Password changed. Your other sessions were signed out.";
  },
});
