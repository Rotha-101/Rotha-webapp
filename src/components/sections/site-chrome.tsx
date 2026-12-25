import type { ReactNode } from "react";

import { HeaderScrollState } from "@/components/islands/header-scroll-state";
import { SkipLink } from "@/components/primitives/skip-link";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import * as tokens from "@/design/tokens";

// The public page frame, shared by the (site) layout and the root 404 so both
// look consistent. Theme (.dark / data-theme) inherits from <html>, managed by
// RootLayout's script and ThemeToggle via src/lib/theme.ts. The admin has its
// own frame and never renders this.
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className={tokens.overrides["site-night"]}>
      {/* Pinned 40px strip at the very top of the document: while it is on
          screen the header stays transparent over the photo hero. */}
      <div id="header-sentinel" aria-hidden="true" className={tokens.overrides["header-sentinel"]} />
      <SkipLink />
      <SiteHeader />
      <HeaderScrollState targetId="site-header" sentinelId="header-sentinel" />
      {/* tabIndex={-1}: without it the skip link moves the scroll position but
          leaves focus on body, so the next Tab returns to the header. */}
      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
