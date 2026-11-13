import { defineApiHandler } from "@/lib/api/handler";
import { projectsService } from "@/lib/services/projects.service";

export const dynamic = "force-dynamic";

export const POST = defineApiHandler({
  permission: "content:write",
  revalidate: true,
  async handler({ user, params }) {
    const { id } = params as { id: string };
    return projectsService.setFeaturedProject(id, user!.id);
  },
});
