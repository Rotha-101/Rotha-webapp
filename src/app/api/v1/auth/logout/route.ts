import { defineApiHandler } from "@/lib/api/handler";
import { endSession } from "@/lib/auth/dal";

export const dynamic = "force-dynamic";

export const POST = defineApiHandler({
  auth: "none",
  async handler() {
    await endSession();
    return { message: "Signed out successfully." };
  },
});
