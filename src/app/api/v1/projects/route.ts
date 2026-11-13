import { defineApiHandler } from "@/lib/api/handler";
import { projectSchema } from "@/lib/cms/schemas";
import { projectsService } from "@/lib/services/projects.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    return projectsService.listProjects();
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: projectSchema,
  revalidate: true,
  async handler({ user, body }) {
    const project = await projectsService.createProject(body, user!.id);
    return project;
  },
});
