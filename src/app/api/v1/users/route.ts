import { defineApiHandler } from "@/lib/api/handler";
import { userCreateSchema } from "@/lib/cms/schemas";
import { usersService } from "@/lib/services/users.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  permission: "users:manage",
  async handler() {
    return usersService.listUsers();
  },
});

export const POST = defineApiHandler({
  permission: "users:manage",
  bodySchema: userCreateSchema,
  async handler({ body }) {
    return usersService.createUser(body);
  },
});
