import { NextResponse } from "next/server";

import { getApiUser } from "@/lib/api/auth";
import { can } from "@/lib/auth/permissions";
import { checkSystemHealth } from "@/lib/services/health.service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const health = await checkSystemHealth();
  const statusCode =
    health.status === "healthy"
      ? 200
      : health.status === "degraded"
        ? 200
        : 503;

  // Expose full runtime diagnostics only to authenticated administrators;
  // anonymous callers receive minimal liveness status without internal details.
  const user = await getApiUser(request);
  const showDetails = Boolean(user && can(user.role, "users:manage"));

  return NextResponse.json(
    {
      success: health.status !== "unhealthy",
      data: showDetails
        ? health
        : {
            status: health.status,
            timestamp: health.timestamp,
          },
    },
    {
      status: statusCode,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Content-Type": "application/json",
      },
    },
  );
}
