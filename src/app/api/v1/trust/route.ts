import { defineApiHandler } from "@/lib/api/handler";
import { trustMarkSchema } from "@/lib/cms/schemas";
import { trustService } from "@/lib/services/trust.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    return trustService.listTrustMarks();
  },
});

export const POST = defineApiHandler({
  permission: "content:write",
  bodySchema: trustMarkSchema,
  revalidate: true,
  async handler({ user, body }) {
    return trustService.createTrustMark(body, user!.id);
  },
});
