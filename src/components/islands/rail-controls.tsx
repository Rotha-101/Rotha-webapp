"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@primer/octicons-react";
import { useEffect, useState } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type RailControlsProps = {
  /** id of the horizontally scrolling list the arrows drive. */
  railId: string;
  prevLabel: string;
  nextLabel: string;
};

type Edges = { readonly atStart: boolean; readonly atEnd: boolean };

/**
 * The two thin line-arrows under the Featured Projects rail (Tokyo reference).
 * Each press scrolls the rail by one card; an arrow disables itself at its end.
 * The rail itself stays a native scroll-snap list, so touch, trackpad and
 * keyboard scrolling all keep working without this island.
 */
export function RailControls({ railId, prevLabel, nextLabel }: RailControlsProps) {
  const [edges, setEdges] = useState<Edges>({ atStart: true, atEnd: false });

  useEffect(() => {
    const rail = document.getElementById(railId);
    if (!rail) return;

    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = rail.scrollWidth - rail.clientWidth;
        setEdges({ atStart: rail.scrollLeft <= 2, atEnd: rail.scrollLeft >= max - 2 });
      });
    };

    measure();
    rail.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [railId]);

  const step = (direction: -1 | 1) => {
    const rail = document.getElementById(railId);
    const card = rail?.firstElementChild as HTMLElement | null;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div className={tokens.overrides["tokyo-rail-controls"]}>
      <button
        type="button"
        onClick={() => step(-1)}
        disabled={edges.atStart}
        aria-controls={railId}
        aria-label={prevLabel}
        className={cn(tokens.overrides["tokyo-rail-btn"], tokens.overrides["focus-ring"])}
      >
        <ArrowLeftIcon size={14} aria-hidden="true" />
        <span aria-hidden="true" className={tokens.overrides["tokyo-rail-btn-line"]} />
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        disabled={edges.atEnd}
        aria-controls={railId}
        aria-label={nextLabel}
        className={cn(tokens.overrides["tokyo-rail-btn"], tokens.overrides["focus-ring"])}
      >
        <span aria-hidden="true" className={tokens.overrides["tokyo-rail-btn-line"]} />
        <ArrowRightIcon size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
