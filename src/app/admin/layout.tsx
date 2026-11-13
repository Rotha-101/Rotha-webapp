import type { Metadata } from "next";

import { ToastProvider } from "@/components/admin/toaster";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// No auth here on purpose: layouts do not re-render on client navigation, so
// a check here would not protect anything. Every page and action verifies the
// session through src/lib/auth/dal.ts.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className={cn(tokens.overrides["admin-canvas"], "flex flex-1 flex-col")}>{children}</div>
    </ToastProvider>
  );
}
