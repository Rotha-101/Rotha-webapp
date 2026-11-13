import { defineApiHandler } from "@/lib/api/handler";
import { techItemSchema } from "@/lib/cms/schemas";
import { techService } from "@/lib/services/tech.service";

export const dynamic = "force-dynamic";

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: techItemSchema,
  revalidate: true,
  async handler({ user, body }) {
    return techService.createItem(body, user!.id);
  },
});
