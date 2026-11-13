"use server";

import { defineAction } from "@/lib/cms/define-action";
import { projectSchema } from "@/lib/cms/schemas";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { projectsService } from "@/lib/services/projects.service";

export const createProject = defineAction({
  permission: "content:write",
  schema: projectSchema,
  async run({ user, data }) {
    const row = await projectsService.createProject(data, user.id);
    return { redirectTo: `/admin/projects/${row.id}?status=created` };
  },
});

export const updateProject = defineAction({
  permission: "content:write",
  schema: withVersion(projectSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    await projectsService.updateProject(id, fields, updatedAt, user.id);
    return "Project saved. The site is updated.";
  },
});

export const setFeaturedProject = defineAction({
  permission: "content:write",
  schema: idOnlySchema,
  async run({ user, data }) {
    await projectsService.setFeaturedProject(data.id, user.id);
    return "Featured project changed — it now shows full-width.";
  },
});

export const deleteProject = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await projectsService.deleteProject(data.id);
    return { redirectTo: "/admin/projects?status=deleted" };
  },
});
