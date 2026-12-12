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
};

export function HubFilterBar({
  baseHref,
  activeCategory,
  categories,
  searchQuery = "",
  searchPlaceholder = "Search...",
  showSearch = true,
}: HubFilterBarProps) {
  const [pathname, hashPart] = baseHref.split("#");
  const suffix = hashPart ? `#${hashPart}` : "";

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
        "flex flex-col gap-4 pb-4 lg:flex-row lg:items-center lg:justify-between",
        tokens.overrides["hairline-bottom"],
      )}
    >
      <nav aria-label="Topic filters" className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <NextLink
              key={cat.slug || "all"}
              href={buildHref(cat.slug)}
              className={
                isActive
                  ? tokens.overrides["hub-filter-pill-active"]
                  : tokens.overrides["hub-filter-pill"]
              }
            >
              <span>{cat.label}</span>
              {typeof cat.count === "number" ? (
                <span className={tokens.overrides["count-strong"]}>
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
          className="flex w-full max-w-sm items-center gap-2"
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
              className={cn(tokens.overrides.input, "pl-9")}
            />
          </div>
          <Button variant="secondary" size="small" type="submit">
            Filter
          </Button>
        </form>
      ) : null}
    </div>
  );
}
