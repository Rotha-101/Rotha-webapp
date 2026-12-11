import { NAV } from "@/content/nav";

export type TabLink = (typeof NAV.links)[number];

/**
 * Resolves the previous and next top-level menu tabs around `pathname`
 * in cyclic order (`Home -> Articles -> Tutorials -> Courses -> News -> Resources -> Projects -> Research -> Home`).
 */
export function getAdjacentTabs(pathname: string): {
  current: TabLink;
  prev: TabLink;
  next: TabLink;
} {
  const links = NAV.links;
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const index = links.findIndex((item) => item.href === normalized);
  const safeIndex = index >= 0 ? index : 0;
  const prev = links[(safeIndex - 1 + links.length) % links.length];
  const next = links[(safeIndex + 1) % links.length];
  return { current: links[safeIndex], prev, next };
}
