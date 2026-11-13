import { defineApiHandler } from "@/lib/api/handler";
import { capabilitiesFor } from "@/lib/auth/permissions";

export const dynamic = "force-dynamic";

export const GET = defineApiHandler({
  auth: "required",
  async handler({ user }) {
    if (!user) return null;
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        capabilities: capabilitiesFor(user.role),
      },
    };
  },
});
