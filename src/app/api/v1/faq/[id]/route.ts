import { defineApiHandler } from "@/lib/api/handler";
import { faqSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { faqService } from "@/lib/services/faq.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return faqService.getFaq(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(faqSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt, ...fields } = body;
    return faqService.updateFaq(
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
    return faqService.deleteFaq(id);
  },
});
