import NextLink from "next/link";
import type { ReactNode } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

/** One row of a content list: optional thumbnail, a linked title with meta
 *  underneath, and the row's actions. Wraps onto two lines on phones. */
export function ListRow({
  href,
  title,
  meta,
  thumb,
  badges,
  actions,
}: {
  href: string;
  title: string;
  meta?: ReactNode;
  thumb?: ReactNode;
  badges?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <li className={cn(tokens.overrides["table-row"], "flex flex-wrap items-center gap-4 py-4")}>
      {thumb ? <div className="w-20 shrink-0">{thumb}</div> : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <NextLink
            href={href}
            className={cn(tokens.overrides["contact-link"], tokens.overrides["focus-ring-inline"], "truncate")}
          >
            {title}
          </NextLink>
          {badges}
        </div>
        {meta ? <p className={cn(tokens.overrides["card-meta"], "line-clamp-2")}>{meta}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </li>
  );
}

export function ListPanel({ children, label }: { children: ReactNode; label: string }) {
  return (
    <section aria-label={label} className={tokens.overrides["admin-panel"]}>
      <ul role="list" className="-my-4 flex flex-col">
        {children}
      </ul>
    </section>
  );
}
