import { defineApiHandler } from "@/lib/api/handler";
import { listAuditLogs } from "@/lib/cms/admin-queries";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  permission: "users:manage",
  async handler({ searchParams }) {
    const search = searchParams.get("search") || undefined;
    const mod = searchParams.get("module") || undefined;
    const limitParam = searchParams.get("limit");
    const offsetParam = searchParams.get("offset");
    const limit = limitParam ? Math.min(Math.max(1, Number(limitParam) || 50), 200) : 50;
    const offset = offsetParam ? Math.max(0, Number(offsetParam) || 0) : 0;
    return listAuditLogs({ search, module: mod, limit, offset });
  },
});
