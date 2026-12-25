import { NAV } from "@/content/nav";
import { JAPAN_TAB_BACKDROPS, type JapanTabKey } from "@/content/placeholders";

export type TabLink = (typeof NAV.links)[number] & {
  readonly key: JapanTabKey;
  readonly backdropSrc: string;
};

export const TAB_NAV_START_EVENT = "rotha:tab-nav-start";

function resolveTabKey(href: string): JapanTabKey {
  if (href === "/") return "home";
  const slug = href.replace(/^\/+/, "") as JapanTabKey;
  return slug in JAPAN_TAB_BACKDROPS ? slug : "home";
}

const ORDERED_TABS: readonly TabLink[] = NAV.links.map((item) => {
  const key = resolveTabKey(item.href);
  return {
    ...item,
    key,
    backdropSrc: JAPAN_TAB_BACKDROPS[key].src,
  };
});

/**
 * Resolves the previous and next top-level menu tabs around `pathname`
 * in cyclic order (`Home -> Articles -> Tutorials -> Courses -> News -> Resources -> Projects -> Research -> Home`),
 * along with their pre-mapped scenic backdrop URLs for smooth preloading.
 */
export function getAdjacentTabs(pathname: string): {
  current: TabLink;
  prev: TabLink;
  next: TabLink;
} {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const index = ORDERED_TABS.findIndex((item) => item.href === normalized);
  const safeIndex = index >= 0 ? index : 0;
  const prev =
    ORDERED_TABS[(safeIndex - 1 + ORDERED_TABS.length) % ORDERED_TABS.length];
  const next = ORDERED_TABS[(safeIndex + 1) % ORDERED_TABS.length];
  return { current: ORDERED_TABS[safeIndex], prev, next };
}
