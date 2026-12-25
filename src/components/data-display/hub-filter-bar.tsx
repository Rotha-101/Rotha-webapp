import { SearchIcon } from "@primer/octicons-react";
import NextLink from "next/link";

import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type FilterTab = {
  readonly label: string;
  readonly slug: string;
  readonly count?: number;
};

type HubFilterBarProps = {
  baseHref: string;
  activeCategory: string;
  categories: readonly FilterTab[];
  searchQuery?: string;
  searchPlaceholder?: string;
  showSearch?: boolean;
  variant?: "default" | "sketch" | "tokyo";
};

export function HubFilterBar({
  baseHref,
  activeCategory,
  categories,
  searchQuery = "",
  searchPlaceholder = "Search...",
  showSearch = true,
  variant = "default",
}: HubFilterBarProps) {
  const [pathname, hashPart] = baseHref.split("#");
  const suffix = hashPart ? `#${hashPart}` : "";
  const isSketch = variant === "sketch";
  const isTokyo = variant === "tokyo";

  const buildHref = (slug: string) => {
    const params = new URLSearchParams();
    if (slug) params.set("category", slug);
    if (searchQuery) params.set("search", searchQuery);
    const qs = params.toString();
    return qs ? `${pathname}?${qs}${suffix}` : baseHref;
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-4 pb-5 lg:flex-row lg:items-center lg:justify-between",
        isTokyo
          ? tokens.overrides["tokyo-filter-bar"]
          : isSketch
            ? tokens.overrides["hub-sketch-filter-bar"]
            : tokens.overrides["hairline-bottom"],
      )}
    >
      <nav
        aria-label="Topic filters"
        className={cn(
          "flex flex-wrap items-center",
          isTokyo ? "gap-x-6 gap-y-2" : "gap-2",
        )}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          const activeClass = isTokyo
            ? tokens.overrides["tokyo-filter-tab-active"]
            : isSketch
              ? tokens.overrides["hub-sketch-pill-active"]
              : tokens.overrides["hub-filter-pill-active"];
          const idleClass = isTokyo
            ? tokens.overrides["tokyo-filter-tab"]
            : isSketch
              ? tokens.overrides["hub-sketch-pill"]
              : tokens.overrides["hub-filter-pill"];

          return (
            <NextLink
              key={cat.slug || "all"}
              href={buildHref(cat.slug)}
              className={isActive ? activeClass : idleClass}
              aria-current={isActive ? "page" : undefined}
            >
              <span>{cat.label}</span>
              {typeof cat.count === "number" ? (
                <span
                  className={
                    isTokyo
                      ? tokens.overrides["tokyo-filter-count"]
                      : tokens.overrides["count-strong"]
                  }
                >
                  {cat.count}
                </span>
              ) : null}
            </NextLink>
          );
        })}
      </nav>

      {showSearch ? (
        <form
          action={pathname}
          method="GET"
          className={cn(
            "flex w-full shrink-0 items-center gap-2",
            isSketch || isTokyo ? "max-w-xs" : "max-w-sm",
          )}
        >
          {activeCategory ? (
            <input type="hidden" name="category" value={activeCategory} />
          ) : null}
          <div className="relative flex-1">
            <span
              className={cn(
                "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3",
                tokens.overrides["card-meta"],
              )}
            >
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={searchQuery}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className={cn(
                isTokyo
                  ? tokens.overrides["tokyo-filter-search"]
                  : isSketch
                    ? tokens.overrides["hub-sketch-search"]
                    : tokens.overrides.input,
                "pl-9",
              )}
            />
          </div>
          {isSketch || isTokyo ? (
            <button
              type="submit"
              className={
                isTokyo
                  ? tokens.overrides["tokyo-filter-btn"]
                  : tokens.overrides["hub-sketch-btn"]
              }
            >
              Filter
            </button>
          ) : (
            <Button variant="secondary" size="small" type="submit">
              Filter
            </Button>
          )}
        </form>
      ) : null}
    </div>
  );
}
