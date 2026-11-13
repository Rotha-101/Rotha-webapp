import { defineApiHandler } from "@/lib/api/handler";
import { roleSchema } from "@/lib/cms/schemas";
import { experienceService } from "@/lib/services/experience.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    return experienceService.listRoles();
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: roleSchema,
  revalidate: true,
  async handler({ user, body }) {
    return experienceService.createRole(body, user!.id);
  },
});
