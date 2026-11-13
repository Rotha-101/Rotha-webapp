import { defineApiHandler } from "@/lib/api/handler";
import { roleSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { experienceService } from "@/lib/services/experience.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return experienceService.getRole(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(roleSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt, ...fields } = body;
    return experienceService.updateRole(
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
    return experienceService.deleteRole(id);
  },
});
