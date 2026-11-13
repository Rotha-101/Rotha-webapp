import { defineApiHandler } from "@/lib/api/handler";
import { faqSchema } from "@/lib/cms/schemas";
import { faqService } from "@/lib/services/faq.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    return faqService.listFaqs();
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: faqSchema,
  revalidate: true,
  async handler({ user, body }) {
    return faqService.createFaq(body, user!.id);
  },
});
