import { LinkExternalIcon, SignOutIcon, ThreeBarsIcon } from "@primer/octicons-react";
import NextLink from "next/link";

import { AdminNav } from "@/components/admin/sidebar";
import { ThemeToggle } from "@/components/islands/theme-toggle";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { SITE } from "@/content/site";
import * as tokens from "@/design/tokens";
import { requireUser } from "@/lib/auth/dal";
import { capabilitiesFor } from "@/lib/auth/permissions";
import { cn } from "@/lib/cn";

import { logout } from "../_actions/auth";

// The signed-in admin frame. requireUser() here only decides what the shell
// shows (name, filtered nav); each page and action still checks for itself.
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const can = capabilitiesFor(user.role);

  const brand = (
    <NextLink
      href="/admin"
      className={cn(tokens.overrides["wordmark"], tokens.overrides["wordmark-hover"], tokens.overrides["focus-ring-inline"])}
    >
      {SITE.wordmark} <span className={tokens.overrides["card-meta"]}>CMS</span>
    </NextLink>
  );

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <a
        href="#main"
        className={cn(tokens.overrides["skip-link"], tokens.overrides["focus-ring"])}
      >
        Skip to content
      </a>

      <aside
        className={cn(
          tokens.overrides["admin-sidebar"],
          "hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 xl:w-72 lg:shrink-0 lg:flex-col lg:gap-8 lg:overflow-y-auto lg:p-4",
        )}
      >
        <div className="flex h-12 items-center px-3">{brand}</div>
        <AdminNav can={can} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className={cn(tokens.overrides["admin-topbar"], "sticky top-0 z-30")}>
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
            <div className="lg:hidden">{brand}</div>
            <p className={cn(tokens.overrides["card-meta"], "hidden lg:block")}>
              Signed in as <strong>{user.name}</strong> · {user.role === "admin" ? "Administrator" : "Editor"}
            </p>
            <div className="flex items-center gap-2">
              <ThemeToggle variant="admin" />
              <Button variant="text-link" asChild className="hidden px-2 py-3 sm:inline-flex">
                <a href="/" target="_blank" rel="noopener noreferrer">
                  View site
                  <Icon icon={LinkExternalIcon} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
              <form action={logout}>
                <Button variant="secondary" type="submit">
                  <Icon icon={SignOutIcon} />
                  Sign out
                </Button>
              </form>
            </div>
          </div>
          {/* Small screens: the same navigation behind a native disclosure —
              no JavaScript, no state. */}
          <details className={cn(tokens.overrides["hairline-top"], "group lg:hidden")}>
            <summary
              className={cn(
                tokens.overrides["admin-nav-link"],
                tokens.overrides["focus-ring"],
                "cursor-pointer list-none px-4 sm:px-6",
              )}
            >
              <Icon icon={ThreeBarsIcon} />
              Menu
            </summary>
            <div className="max-h-96 overflow-y-auto px-4 pb-4 sm:px-6">
              <AdminNav can={can} />
            </div>
          </details>
        </header>

        <main id="main" tabIndex={-1} className="flex-1 px-4 py-8 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="flex w-full flex-col gap-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
