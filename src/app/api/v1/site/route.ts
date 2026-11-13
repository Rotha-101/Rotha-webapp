import { defineApiHandler } from "@/lib/api/handler";
import { siteService } from "@/lib/services/site.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    const data = await siteService.getPublicSiteData();
    return data;
  },
});
