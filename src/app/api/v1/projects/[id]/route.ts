import { defineApiHandler } from "@/lib/api/handler";
import { projectSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { projectsService } from "@/lib/services/projects.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return projectsService.getProject(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(projectSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt, ...fields } = body;
    const project = await projectsService.updateProject(
      id || body.id,
      fields,
      updatedAt,
      user!.id,
    );
    return project;
  },
});

export const DELETE = defineApiHandler({
  permission: "content:delete",
  revalidate: true,
  async handler({ params }) {
    const { id } = params as { id: string };
    return projectsService.deleteProject(id);
  },
});