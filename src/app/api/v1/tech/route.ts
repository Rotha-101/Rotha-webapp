import { defineApiHandler } from "@/lib/api/handler";
import { techService } from "@/lib/services/tech.service";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "none",
  async handler() {
    const [groups, items] = await Promise.all([
      techService.listGroups(),
      techService.listItems(),
    ]);
    return { groups, items };
  },
});
