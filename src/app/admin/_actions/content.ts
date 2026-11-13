"use server";

import { defineAction } from "@/lib/cms/define-action";
import {
  faqSchema,
  roleSchema,
  techGroupSchema,
  techItemSchema,
  testimonialSchema,
  trustMarkSchema,
} from "@/lib/cms/schemas";
import { idOnlySchema, withVersion } from "@/lib/cms/versioning";
import { experienceService } from "@/lib/services/experience.service";
import { testimonialsService } from "@/lib/services/testimonials.service";
import { faqService } from "@/lib/services/faq.service";
import { techService } from "@/lib/services/tech.service";
import { trustService } from "@/lib/services/trust.service";

// ------------------------------------------------------------- experience

export const createRole = defineAction({
  permission: "content:write",
  schema: roleSchema,
  async run({ user, data }) {
    const row = await experienceService.createRole(data, user.id);
    return { redirectTo: `/admin/experience/${row.id}?status=created` };
  },
});

export const updateRole = defineAction({
  permission: "content:write",
  schema: withVersion(roleSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    await experienceService.updateRole(id, fields, updatedAt, user.id);
    return "Role saved. The site is updated.";
  },
});

export const deleteRole = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await experienceService.deleteRole(data.id);
    return { redirectTo: "/admin/experience?status=deleted" };
  },
});

// ----------------------------------------------------------- testimonials

export const createTestimonial = defineAction({
  permission: "content:write",
  schema: testimonialSchema,
  async run({ user, data }) {
    const row = await testimonialsService.createTestimonial(data, user.id);
    return { redirectTo: `/admin/testimonials/${row.id}?status=created` };
  },
});

export const updateTestimonial = defineAction({
  permission: "content:write",
  schema: withVersion(testimonialSchema),
  async run({ user, data }) {
    await testimonialsService.updateTestimonial(data.id, data, data.updatedAt, user.id);
    return "Testimonial saved. The site is updated.";
  },
});

export const deleteTestimonial = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await testimonialsService.deleteTestimonial(data.id);
    return { redirectTo: "/admin/testimonials?status=deleted" };
  },
});

// -------------------------------------------------------------------- faq

export const createFaq = defineAction({
  permission: "content:write",
  schema: faqSchema,
  async run({ user, data }) {
    const row = await faqService.createFaq(data, user.id);
    return { redirectTo: `/admin/faq/${row.id}?status=created` };
  },
});

export const updateFaq = defineAction({
  permission: "content:write",
  schema: withVersion(faqSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    await faqService.updateFaq(id, fields, updatedAt, user.id);
    return "FAQ entry saved. The site is updated.";
  },
});

export const deleteFaq = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await faqService.deleteFaq(data.id);
    return { redirectTo: "/admin/faq?status=deleted" };
  },
});

// ------------------------------------------------------------- tech stack

export const createTechGroup = defineAction({
  permission: "content:write",
  schema: techGroupSchema,
  async run({ user, data }) {
    await techService.createGroup(data, user.id);
    return { redirectTo: "/admin/tech?status=created" };
  },
});

export const updateTechGroup = defineAction({
  permission: "content:write",
  schema: withVersion(techGroupSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    await techService.updateGroup(id, fields, updatedAt, user.id);
    return "Group saved. The site is updated.";
  },
});

export const deleteTechGroup = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await techService.deleteGroup(data.id);
    return { redirectTo: "/admin/tech?status=deleted" };
  },
});

export const createTechItem = defineAction({
  permission: "content:write",
  schema: techItemSchema,
  async run({ user, data }) {
    await techService.createItem(data, user.id);
    return { redirectTo: "/admin/tech?status=created" };
  },
});

export const updateTechItem = defineAction({
  permission: "content:write",
  schema: withVersion(techItemSchema),
  async run({ user, data }) {
    const { id, updatedAt, ...fields } = data;
    await techService.updateItem(id, fields, updatedAt, user.id);
    return "Item saved. The site is updated.";
  },
});

export const deleteTechItem = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await techService.deleteItem(data.id);
    return { redirectTo: "/admin/tech?status=deleted" };
  },
});

// --------------------------------------------------------- client logos

export const createTrustMark = defineAction({
  permission: "content:write",
  schema: trustMarkSchema,
  async run({ user, data }) {
    const row = await trustService.createTrustMark(data, user.id);
    return { redirectTo: `/admin/trust/${row.id}?status=created` };
  },
});

export const updateTrustMark = defineAction({
  permission: "content:write",
  schema: withVersion(trustMarkSchema),
  async run({ user, data }) {
    await trustService.updateTrustMark(data.id, data, data.updatedAt, user.id);
    return "Client logo saved. The site is updated.";
  },
});

export const deleteTrustMark = defineAction({
  permission: "content:delete",
  schema: idOnlySchema,
  async run({ data }) {
    await trustService.deleteTrustMark(data.id);
    return { redirectTo: "/admin/trust?status=deleted" };
  },
});
