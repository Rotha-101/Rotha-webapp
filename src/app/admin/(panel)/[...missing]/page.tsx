import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/dal";

// Unknown /admin/* paths get the admin 404 (inside the shell) rather than the
// public one — but only for signed-in users.
export default async function MissingAdminPage() {
  await requireUser();
  notFound();
}
