import type { ReactNode } from "react";

import { HeaderScrollState } from "@/components/islands/header-scroll-state";
import { SkipLink } from "@/components/primitives/skip-link";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import * as tokens from "@/design/tokens";

// The public page frame, shared by the (site) layout and the root 404 so both
// look exactly as they did when it lived in the root layout. The admin has its
// own frame and never renders this.
//
// Tokyo editorial: every public page is dark-scoped (`dark` class plus
// data-theme="dark") and painted navy by .site-night, so each card renders its
// existing dark variant regardless of any stored theme. There is no theme
// toggle on the public site any more.
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div data-theme="dark" className={tokens.overrides["site-night"]}>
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
