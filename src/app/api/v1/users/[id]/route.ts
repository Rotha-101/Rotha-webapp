import { defineApiHandler } from "@/lib/api/handler";
import { userUpdateSchema } from "@/lib/cms/schemas";
import { usersService } from "@/lib/services/users.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  permission: "users:manage",
  async handler({ params }) {
    const { id } = params as { id: string };
    return usersService.getUser(id);
  },
});

export const PUT = defineApiHandler({
  permission: "users:manage",
  bodySchema: userUpdateSchema,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    return usersService.updateUser(id, body, user!);
  },
});

export const DELETE = defineApiHandler({
  permission: "users:manage",
  async handler({ user, params }) {
    const { id } = params as { id: string };
    return usersService.deleteUser(id, user!);
  },
});
