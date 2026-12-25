"use client";

import { useEffect } from "react";

type HeaderScrollStateProps = {
  /** id of the <header> that receives `data-scrolled`. */
  targetId: string;
  /** id of a zero-width sentinel pinned to the top of the document. */
  sentinelId: string;
};

/**
 * Renders nothing. Flags the header with `data-scrolled` once the top-of-page
 * sentinel leaves the viewport, so CSS can fade it from transparent (over the
 * photo heroes) to a solid navy bar. An IntersectionObserver, not a scroll
 * listener: it fires twice per crossing instead of on every frame, and a page
 * opened part-way down is flagged on the observer's first callback.
 */
export function HeaderScrollState({ targetId, sentinelId }: HeaderScrollStateProps) {
  useEffect(() => {
    const header = document.getElementById(targetId);
    const sentinel = document.getElementById(sentinelId);
    if (!header || !sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) header.removeAttribute("data-scrolled");
      else header.setAttribute("data-scrolled", "true");
    });
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [targetId, sentinelId]);

  return null;
}
