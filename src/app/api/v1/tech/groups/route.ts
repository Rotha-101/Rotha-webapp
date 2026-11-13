import { defineApiHandler } from "@/lib/api/handler";
import { techGroupSchema } from "@/lib/cms/schemas";
import { techService } from "@/lib/services/tech.service";

export const dynamic = "force-dynamic";

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: techGroupSchema,
  revalidate: true,
  async handler({ user, body }) {
    return techService.createGroup(body, user!.id);
  },
});
