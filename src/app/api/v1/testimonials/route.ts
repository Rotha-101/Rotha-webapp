import { defineApiHandler } from "@/lib/api/handler";
import { testimonialSchema } from "@/lib/cms/schemas";
import { testimonialsService } from "@/lib/services/testimonials.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    return testimonialsService.listTestimonials();
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: testimonialSchema,
  revalidate: true,
  async handler({ user, body }) {
    return testimonialsService.createTestimonial(body, user!.id);
  },
});
