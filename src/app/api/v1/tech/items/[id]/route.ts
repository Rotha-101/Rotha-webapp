import { defineApiHandler } from "@/lib/api/handler";
import { techItemSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { techService } from "@/lib/services/tech.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return techService.getItem(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(techItemSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt, ...fields } = body;
    return techService.updateItem(
      id || body.id,
      fields,
      updatedAt,
      user!.id,
    );
  },
});

export const DELETE = defineApiHandler({
  permission: "content:delete",
  revalidate: true,
  async handler({ params }) {
    const { id } = params as { id: string };
    return techService.deleteItem(id);
  },
});
