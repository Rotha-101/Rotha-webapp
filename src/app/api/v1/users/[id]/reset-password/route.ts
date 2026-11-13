import { defineApiHandler } from "@/lib/api/handler";
import { resetPasswordSchema } from "@/lib/cms/schemas";
import { usersService } from "@/lib/services/users.service";

export const dynamic = "force-dynamic";

export const POST = defineApiHandler({
  permission: "users:manage",
  bodySchema: resetPasswordSchema,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    return usersService.resetPassword(id, body, user!);
  },
});
