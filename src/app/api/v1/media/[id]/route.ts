import { defineApiHandler } from "@/lib/api/handler";
import { mediaAltSchema } from "@/lib/cms/schemas";
import { mediaService } from "@/lib/services/media.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  permission: "media:write",
  async handler({ params }) {
    const { id } = params as { id: string };
    return mediaService.getMedia(id);
  },
});

export const PATCH = defineApiHandler({
  permission: "media:write",
  bodySchema: mediaAltSchema,
  async handler({ user, body, params }) {
    const { id } = params as { id: string };
    return mediaService.updateMediaAlt(id, body.alt, user!.id);
  },
});

export const DELETE = defineApiHandler({
  permission: "media:delete",
  async handler({ params }) {
    const { id } = params as { id: string };
    return mediaService.deleteMedia(id);
  },
});