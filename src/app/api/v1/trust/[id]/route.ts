import { defineApiHandler } from "@/lib/api/handler";
import { trustMarkSchema } from "@/lib/cms/schemas";
import { withVersion } from "@/lib/cms/versioning";
import { trustService } from "@/lib/services/trust.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler({ params }) {
    const { id } = params as { id: string };
    return trustService.getTrustMark(id);
  },
});

export const PUT = defineApiHandler({
  permission: "content:write",
  bodySchema: withVersion(trustMarkSchema),
  revalidate: true,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    const { updatedAt } = body;
    return trustService.updateTrustMark(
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
    return trustService.deleteTrustMark(id);
  },
});
