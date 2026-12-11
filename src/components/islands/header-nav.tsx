"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import NextLink from "next/link";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import type { Href } from "@/content/types";
import { TAB_NAV_START_EVENT } from "@/lib/tab-navigation";

export interface HeaderNavLink {
  readonly href: Href;
  readonly label: ReactNode;
}

export interface HeaderNavProps {
  readonly links: readonly HeaderNavLink[];
  readonly landmarkLabel: string;
}

interface PillGeometry {
  readonly left: number;
  readonly width: number;
  readonly opacity: number;
}

export function HeaderNav({ links, landmarkLabel }: HeaderNavProps) {
  const pathname = usePathname();
  // Initialize to empty string to ensure SSR and initial client hydration match perfectly
  const [currentHash, setCurrentHash] = useState<string>("");
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Geometry state for the smooth sliding active capsule
  const [pillStyle, setPillStyle] = useState<PillGeometry | null>(null);

  const navGroupRef = useRef<HTMLUListElement>(null);
  const tabRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync optimistic selection during render when pathname changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setPendingHref(null);
  }

  useEffect(() => {
    if (typeof window === "undefined") return;

    const frameId = requestAnimationFrame(() => {
      if (window.location.hash) {
        setCurrentHash(window.location.hash);
      }
    });

    const onHashChange = () => {
      setCurrentHash(window.location.hash);
      setPendingHref(null);
    };

    window.addEventListener("hashchange", onHashChange);

    // Scroll spy on home page: if #work is intersecting, update hash state
    let observer: IntersectionObserver | null = null;
    if (pathname === "/") {
      const workEl = document.getElementById("work");
      if (workEl && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            // Suppress scroll-spy updates while programmatic smooth scrolling is active
            if (isProgrammaticScrollRef.current) return;

            for (const entry of entries) {
              if (entry.isIntersecting) {
                setCurrentHash("#work");
              } else if (window.scrollY < 400) {
                setCurrentHash("");
              }
            }
          },
          { threshold: 0.25 },
        );
        observer.observe(workEl);
      }
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("hashchange", onHashChange);
      observer?.disconnect();
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [pathname]);

  useEffect(() => {
    const onTabNavStart = (event: Event) => {
      const custom = event as CustomEvent<{ href?: string }>;
      if (custom.detail?.href) {
        setPendingHref(custom.detail.href);
      }
    };
    window.addEventListener(TAB_NAV_START_EVENT, onTabNavStart);
    return () => {
      window.removeEventListener(TAB_NAV_START_EVENT, onTabNavStart);
    };
  }, []);

  const checkIsActive = (href: string) => {
    if (pendingHref !== null) {
      if (href === pendingHref) return true;
      if (href === "/" && pendingHref === "/#hero") return true;
      if (href === "/#hero" && pendingHref === "/") return true;
      return false;
    }

    // 1. Home link
    if (href === "/" || href === "/#hero") {
      return pathname === "/" && (!currentHash || currentHash === "#hero");
    }

    // 2. Projects (#work) anchor
    if (href === "/#work" || href === "#work") {
      return pathname === "/" && currentHash === "#work";
    }

    // 3. Multi-page sections (e.g. /articles, /tutorials, /courses, /news, /resources, /research)
    if (href.startsWith("/")) {
      const cleanHref = href.split("#")[0];
      return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
    }

    return false;
  };

  const activeHref = links.find((link) => checkIsActive(link.href))?.href;

  // Measure and update the sliding pill geometry smoothly
  useEffect(() => {
    let cancel = false;

    const updatePill = () => {
      if (cancel) return;
      if (!activeHref) {
        setPillStyle(null);
        return;
      }

      const navEl = navGroupRef.current;
      const targetEl = tabRefs.current.get(activeHref);

      if (!navEl || !targetEl) {
        setPillStyle(null);
        return;
      }

      const navRect = navEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      setPillStyle({
        left: targetRect.left - navRect.left,
        width: targetRect.width,
        opacity: 1,
      });
    };

    const frameId = requestAnimationFrame(updatePill);

    // Re-measure on resize or when fonts finish loading
    window.addEventListener("resize", updatePill);
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(updatePill);
    }

    return () => {
      cancel = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updatePill);
    };
  }, [activeHref, links]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setPendingHref(href);

    // Smooth in-page scrolling if already on homepage
    if (pathname === "/") {
      if (href === "/" || href === "/#hero") {
        e.preventDefault();
        isProgrammaticScrollRef.current = true;
        if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 750);

        window.scrollTo({ top: 0, behavior: "smooth" });
        setCurrentHash("");
        window.history.pushState(null, "", "/");
        return;
      }

      if (href === "/#work" || href === "#work") {
        e.preventDefault();
        const workEl = document.getElementById("work");
        if (workEl) {
          isProgrammaticScrollRef.current = true;
          if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
          scrollTimeoutRef.current = setTimeout(() => {
            isProgrammaticScrollRef.current = false;
          }, 750);

          workEl.scrollIntoView({ behavior: "smooth" });
          setCurrentHash("#work");
          window.history.pushState(null, "", "/#work");
          return;
        }
      }
    }
  };

  return (
    <nav aria-label={landmarkLabel} className="hidden md:block">
      <ul
        ref={navGroupRef}
        className={cn(
          tokens.components["nav-pill-group"],
          "relative flex items-center gap-1",
        )}
      >
        {/* Hardware-accelerated 2px accent-emphasis active indicator bar */}
        {pillStyle && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 h-0.5 rounded-full bg-accent-emphasis transition-all duration-200 ease-out motion-reduce:transition-none"
            style={{
              left: `${pillStyle.left + 8}px`,
              width: `${Math.max(pillStyle.width - 16, 16)}px`,
              opacity: pillStyle.opacity,
            }}
          />
        )}

        {links.map((link) => {
          const active = checkIsActive(link.href);

          return (
            <li key={link.href} className="relative z-10">
              <NextLink
                ref={(el) => {
                  if (el) {
                    tabRefs.current.set(link.href, el);
                  } else {
                    tabRefs.current.delete(link.href);
                  }
                }}
                href={link.href}
                prefetch={true}
                className={cn(
                  tokens.components["category-tab"],
                  "inline-flex items-center cursor-pointer select-none",
                  active
                    ? tokens.overrides["category-tab-active"]
                    : tokens.overrides["category-tab-inactive"],
                  tokens.overrides["focus-ring-inline"],
                )}
                aria-current={active ? "page" : undefined}
                onClick={(e) => handleClick(e, link.href)}
              >
                <span className="nav-label">{link.label}</span>
              </NextLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
