"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import { useToast } from "@/components/admin/toaster";

const MESSAGES: Readonly<Record<string, string>> = {
  created: "Created. It is live on the site now.",
  deleted: "Deleted.",
};

/** After a redirect (create → edit page, delete → list) the action's own
 *  toast is gone with the old page; ?status= carries it across, once. */
export function Flash() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const status = params.get("status");
  // Dev StrictMode mounts effects twice; announce each redirect only once.
  const shown = useRef<string | null>(null);

  useEffect(() => {
    if (!status || !MESSAGES[status] || shown.current === pathname + status) return;
    shown.current = pathname + status;
    toast("success", MESSAGES[status]);
    const rest = new URLSearchParams(params);
    rest.delete("status");
    router.replace(rest.size ? `${pathname}?${rest}` : pathname, { scroll: false });
  }, [status, params, pathname, router, toast]);

  return null;
}
