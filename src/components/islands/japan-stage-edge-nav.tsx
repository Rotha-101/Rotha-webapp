"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@primer/octicons-react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type MouseEvent } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { getAdjacentTabs, TAB_NAV_START_EVENT } from "@/lib/tab-navigation";

type JapanStageEdgeNavProps = {
  /** Explicit route override (e.g. "/" on the static hero) for SSR parity. */
  initialPathname?: string;
};

/**
 * Frosted glass edge navigation buttons for stepping backward and forward
 * through the header menu tabs with route prefetching and backdrop preloading.
 */
export function JapanStageEdgeNav({ initialPathname }: JapanStageEdgeNavProps) {
  const livePathname = usePathname();
  const pathname = initialPathname ?? livePathname;
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingDir, setPendingDir] = useState<"prev" | "next" | null>(null);
  const [trackedPathname, setTrackedPathname] = useState(pathname);

  if (trackedPathname !== pathname) {
    setTrackedPathname(pathname);
    setPendingDir(null);
  }

  const { prev, next } = getAdjacentTabs(pathname);

  // Warm adjacent tab RSC payloads and backdrop photography so tab switches
  // render without a cold flash.
  useEffect(() => {
    router.prefetch(prev.href);
    router.prefetch(next.href);

    if (typeof window === "undefined") return;
    const warmPrev = new window.Image();
    warmPrev.decoding = "async";
    warmPrev.src = prev.backdropSrc;

    const warmNext = new window.Image();
    warmNext.decoding = "async";
    warmNext.src = next.backdropSrc;
  }, [router, prev.href, prev.backdropSrc, next.href, next.backdropSrc]);

  const handleNavigate = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    dir: "prev" | "next",
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setPendingDir(dir);
    window.dispatchEvent(
      new CustomEvent(TAB_NAV_START_EVENT, { detail: { href } }),
    );
    startTransition(() => {
      router.push(href);
    });
  };

  return (
    <>
      <NextLink
        href={prev.href}
        prefetch={true}
        onClick={(e) => handleNavigate(e, prev.href, "prev")}
        data-pending={isPending && pendingDir === "prev" ? "true" : undefined}
        aria-label={`Back to ${prev.label}`}
        title={`Back to ${prev.label}`}
        className={cn(
          tokens.overrides["japan-edge-nav-btn"],
          tokens.overrides["japan-edge-nav-prev"],
        )}
      >
        <span aria-hidden="true" className={tokens.overrides["japan-edge-nav-icon"]}>
          <ChevronLeftIcon size={18} />
        </span>
        <span className={tokens.overrides["japan-edge-nav-label"]}>
          {prev.label}
        </span>
      </NextLink>

      <NextLink
        href={next.href}
        prefetch={true}
        onClick={(e) => handleNavigate(e, next.href, "next")}
        data-pending={isPending && pendingDir === "next" ? "true" : undefined}
        aria-label={`Next to ${next.label}`}
        title={`Next to ${next.label}`}
        className={cn(
          tokens.overrides["japan-edge-nav-btn"],
          tokens.overrides["japan-edge-nav-next"],
        )}
      >
        <span aria-hidden="true" className={tokens.overrides["japan-edge-nav-icon"]}>
          <ChevronRightIcon size={18} />
        </span>
        <span className={tokens.overrides["japan-edge-nav-label"]}>
          {next.label}
        </span>
      </NextLink>
    </>
  );
}
