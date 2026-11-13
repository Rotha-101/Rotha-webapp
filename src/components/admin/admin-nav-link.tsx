"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

/** Sidebar link; active for its own path and everything beneath it. */
export function AdminNavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const active = href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <NextLink
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        tokens.overrides["admin-nav-link"],
        tokens.overrides["admin-nav-link-hover"],
        tokens.overrides["focus-ring"],
        active && tokens.overrides["admin-nav-link-active"],
      )}
    >
      {children}
    </NextLink>
  );
}
