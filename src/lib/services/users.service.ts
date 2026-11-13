import "server-only";

import { and, count, eq, ne } from "drizzle-orm";
import type { z } from "zod";

import { ConflictError, ForbiddenError, NotFoundError } from "@/lib/api/errors";
import { hashPassword } from "@/lib/auth/password";
import type { SessionUser } from "@/lib/auth/dal";
import { isUuid } from "@/lib/cms/admin-queries";
import type {
  resetPasswordSchema,
  userCreateSchema,
  userUpdateSchema,
} from "@/lib/cms/schemas";
import { getDb } from "@/lib/db";
import { sessions, users, type UserRow } from "@/lib/db/schema";

export type UserSafeDto = Omit<UserRow, "passwordHash">;

async function activeAdminCount(excludingId?: string): Promise<number> {
  const [row] = await getDb()
    .select({ n: count() })
    .from(users)
    .where(
      and(
        eq(users.role, "admin"),
        eq(users.isActive, true),
        excludingId ? ne(users.id, excludingId) : undefined,
      ),
    );
  return row?.n ?? 0;
}

export class UsersService {
  async listUsers(): Promise<UserSafeDto[]> {
    return getDb()
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        isActive: users.isActive,
        lastLoginAt: users.lastLoginAt,
        passwordChangedAt: users.passwordChangedAt,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(users)
      .orderBy(users.createdAt);
  }

  async getUser(id: string): Promise<UserSafeDto> {
    if (!isUuid(id)) throw new NotFoundError(`User with id '${id}' not found.`);
    const [row] = await getDb()
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        isActive: users.isActive,
        lastLoginAt: users.lastLoginAt,
        passwordChangedAt: users.passwordChangedAt,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(users)
      .where(eq(users.id, id));

    if (!row) throw new NotFoundError(`User with id '${id}' not found.`);
    return row;
  }

  async createUser(data: z.infer<typeof userCreateSchema>): Promise<UserSafeDto> {
    const passwordHash = await hashPassword(data.password);
    const [row] = await getDb()
      .insert(users)
      .values({
        name: data.name,
        email: data.email.toLowerCase().trim(),
        role: data.role,
        passwordHash,
      })
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        isActive: users.isActive,
        lastLoginAt: users.lastLoginAt,
        passwordChangedAt: users.passwordChangedAt,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      });

    return row;
  }

  async updateUser(
    id: string,
    data: z.infer<typeof userUpdateSchema>,
    currentUser: SessionUser,
  ): Promise<UserSafeDto> {
    if (!isUuid(id)) throw new NotFoundError(`User with id '${id}' not found.`);

    const isSelf = id === currentUser.id;
    if (isSelf && (data.role !== "admin" || !data.isActive)) {
      throw new ForbiddenError("You cannot demote or deactivate your own account.");
    }

    if ((data.role !== "admin" || !data.isActive) && (await activeAdminCount(id)) === 0) {
      throw new ConflictError("This is the last active admin. Promote another active user first.");
    }

    const emailLower = data.email.toLowerCase().trim();

    return getDb().transaction(async (tx) => {
      const [updated] = await tx
        .update(users)
        .set({
          name: data.name,
          email: emailLower,
          role: data.role,
          isActive: data.isActive,
          updatedAt: new Date(),
        })
        .where(eq(users.id, id))
        .returning({
          id: users.id,
          email: users.email,
          name: users.name,
          role: users.role,
          isActive: users.isActive,
          lastLoginAt: users.lastLoginAt,
          passwordChangedAt: users.passwordChangedAt,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt,
        });

      if (!updated) throw new NotFoundError(`User with id '${id}' not found.`);

      // If deactivated, revoke all open sessions immediately
      if (!data.isActive) {
        await tx.delete(sessions).where(eq(sessions.userId, id));
      }

      return updated;
    });
  }

  async resetPassword(
    id: string,
    data: z.infer<typeof resetPasswordSchema>,
    currentUser: SessionUser,
  ): Promise<{ message: string }> {
    if (!isUuid(id)) throw new NotFoundError(`User with id '${id}' not found.`);
    if (id === currentUser.id) {
      throw new ForbiddenError("Change your own password from My Account where current password verification is enforced.");
    }

    const passwordHash = await hashPassword(data.password);

    await getDb().transaction(async (tx) => {
      const [user] = await tx
        .update(users)
        .set({
          passwordHash,
          passwordChangedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(users.id, id))
        .returning({ id: users.id });

      if (!user) throw new NotFoundError(`User with id '${id}' not found.`);

      // Sign out all their sessions
      await tx.delete(sessions).where(eq(sessions.userId, id));
    });

    return { message: "Password reset successfully. Open sessions were revoked." };
  }

  async deleteUser(id: string, currentUser: SessionUser): Promise<{ id: string }> {
    if (!isUuid(id)) throw new NotFoundError(`User with id '${id}' not found.`);
    if (id === currentUser.id) {
      throw new ForbiddenError("You cannot delete your own account.");
    }

    const [target] = await getDb().select().from(users).where(eq(users.id, id));
    if (!target) throw new NotFoundError(`User with id '${id}' not found.`);

    if (target.role === "admin" && target.isActive && (await activeAdminCount(target.id)) === 0) {
      throw new ConflictError("This is the last active admin and cannot be deleted.");
    }

    await getDb().delete(users).where(eq(users.id, id));
    return { id };
  }
}

export const usersService = new UsersService();
