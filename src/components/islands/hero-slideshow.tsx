"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type HeroSlide = {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
};

type HeroSlideshowProps = {
  slides: readonly HeroSlide[];
  /** Auto-advance period. WCAG 2.2.2: anything moving longer than 5s needs a pause control — it has one. */
  intervalMs?: number;
};

type SlideState = {
  readonly active: number;
  /** Slides whose <img> has been mounted. Starts with 01 and 02 so the first
      crossfade never waits on the network; each move pre-mounts the next. */
  readonly mounted: ReadonlySet<number>;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
// Server snapshot: assume reduced motion so nothing auto-advances before
// hydration has read the real preference.
const getReducedMotionServer = () => true;

const pad = (n: number) => String(n).padStart(2, "0");

function moveTo(state: SlideState, index: number, count: number): SlideState {
  const mounted = new Set(state.mounted);
  mounted.add(index);
  mounted.add((index + 1) % count);
  return { active: index, mounted };
}

/**
 * Full-bleed crossfading backdrop for the home hero plus its vertical
 * 01–05 pager (Tokyo reference). Auto-advances, and pauses while the pointer
 * or keyboard focus is inside the hero, while the tab is hidden, under
 * prefers-reduced-motion, or when the visitor presses the pause control.
 */
export function HeroSlideshow({ slides, intervalMs = 7000 }: HeroSlideshowProps) {
  const count = slides.length;
  const [state, setState] = useState<SlideState>(() => ({
    active: 0,
    mounted: new Set([0, Math.min(1, count - 1)]),
  }));
  const [userPaused, setUserPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );
  const pagerRef = useRef<HTMLDivElement>(null);

  // Hover / focus anywhere in the hero section pauses the rotation, so a
  // visitor reading the title or tabbing through the teasers is never
  // interrupted by a backdrop change.
  useEffect(() => {
    const section = pagerRef.current?.closest("section");
    if (!section) return;
    const enter = () => setInteracting(true);
    const leave = () => setInteracting(false);
    const focusOut = (e: FocusEvent) => {
      if (!section.contains(e.relatedTarget as Node | null)) setInteracting(false);
    };
    section.addEventListener("pointerenter", enter);
    section.addEventListener("pointerleave", leave);
    section.addEventListener("focusin", enter);
    section.addEventListener("focusout", focusOut);
    return () => {
      section.removeEventListener("pointerenter", enter);
      section.removeEventListener("pointerleave", leave);
      section.removeEventListener("focusin", enter);
      section.removeEventListener("focusout", focusOut);
    };
  }, []);

  const running = count > 1 && !userPaused && !interacting && !reducedMotion;

  // state.active is a dependency on purpose: picking a slide restarts the
  // countdown instead of jumping again a moment later.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      if (document.hidden) return;
      setState((s) => moveTo(s, (s.active + 1) % count, count));
    }, intervalMs);
    return () => window.clearTimeout(id);
  }, [running, state.active, count, intervalMs]);

  const goTo = (index: number) => setState((s) => moveTo(s, index, count));

  return (
    <>
      <div className={tokens.overrides["tokyo-hero-media"]}>
        {slides.map((slide, index) =>
          state.mounted.has(index) ? (
            <div
              key={slide.src}
              data-active={index === state.active ? "true" : undefined}
              aria-hidden={index === state.active ? undefined : true}
              className={tokens.overrides["tokyo-hero-slide"]}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : "low"}
                sizes="100vw"
                unoptimized
                className={tokens.overrides["tokyo-hero-slide-image"]}
              />
            </div>
          ) : null,
        )}
        <div aria-hidden="true" className={tokens.overrides["tokyo-hero-scrim"]} />
      </div>

      {count > 1 ? (
        <div
          ref={pagerRef}
          role="group"
          aria-label="Hero backdrop slideshow"
          className={tokens.overrides["tokyo-pager"]}
        >
          <ol role="list" className={tokens.overrides["tokyo-pager-list"]}>
            {slides.map((slide, index) => {
              const active = index === state.active;
              return (
                <li key={slide.src}>
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show slide ${index + 1} of ${count}: ${slide.alt}`}
                    aria-current={active ? "true" : undefined}
                    data-active={active ? "true" : undefined}
                    className={cn(
                      tokens.overrides["tokyo-pager-btn"],
                      tokens.overrides["focus-ring"],
                    )}
                  >
                    <span className={tokens.overrides["tokyo-pager-num"]}>{pad(index + 1)}</span>
                    <span aria-hidden="true" className={tokens.overrides["tokyo-pager-line"]} />
                  </button>
                </li>
              );
            })}
          </ol>

          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            aria-pressed={userPaused}
            className={cn(
              tokens.overrides["tokyo-pager-toggle"],
              tokens.overrides["focus-ring"],
            )}
          >
            {userPaused ? (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="currentColor">
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="currentColor">
                <rect x="3.5" y="2.5" width="3" height="11" rx="0.5" />
                <rect x="9.5" y="2.5" width="3" height="11" rx="0.5" />
              </svg>
            )}
          </button>
        </div>
      ) : null}
    </>
  );
}
