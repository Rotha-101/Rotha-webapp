import { defineApiHandler } from "@/lib/api/handler";
import { testimonialSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { testimonialsService } from "@/lib/services/testimonials.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return testimonialsService.getTestimonial(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(testimonialSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt } = body;
    return testimonialsService.updateTestimonial(
      id || body.id,
      body,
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
    return testimonialsService.deleteTestimonial(id);
  },
});
