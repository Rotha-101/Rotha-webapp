import { NextResponse } from "next/server";

import { checkSystemHealth } from "@/lib/services/health.service";

export const dynamic = "force-dynamic";

export async function GET() {
  const health = await checkSystemHealth();
  const statusCode = health.status === "healthy" ? 200 : health.status === "degraded" ? 200 : 503;

  return NextResponse.json(
    {
      success: health.status !== "unhealthy",
      data: health,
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
