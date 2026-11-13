import { defineApiHandler } from "@/lib/api/handler";
import { techGroupSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { techService } from "@/lib/services/tech.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return techService.getGroup(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(techGroupSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt, ...fields } = body;
    return techService.updateGroup(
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
    return techService.deleteGroup(id);
  },
});
