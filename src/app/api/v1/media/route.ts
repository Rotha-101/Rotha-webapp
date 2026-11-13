import { ValidationError } from "@/lib/api/errors";
import { defineApiHandler } from "@/lib/api/handler";
import { apiSuccess } from "@/lib/api/response";
import { mediaService } from "@/lib/services/media.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  permission: "media:write",
  async handler() {
    return mediaService.listMedia();
  },
});

export const POST = defineApiHandler({
  permission: "media:write",
  async handler({ request, user }) {
    const formData = await request.formData();
    const file = formData.get("file");
    const alt = String(formData.get("alt") ?? "");

    if (!file) {
      throw new ValidationError("No file provided in form data.");
    }

    const row = await mediaService.uploadMedia(file, alt, user!.id);
    return apiSuccess(row, { status: 201 });
  },
});