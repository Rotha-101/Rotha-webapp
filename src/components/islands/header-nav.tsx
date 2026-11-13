"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import NextLink from "next/link";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import type { Href } from "@/content/types";

export interface HeaderNavLink {
  readonly href: Href;
  readonly label: ReactNode;
}

export interface HeaderNavProps {
  readonly links: readonly HeaderNavLink[];
  readonly landmarkLabel: string;
}

export function HeaderNav({ links, landmarkLabel }: HeaderNavProps) {
  const pathname = usePathname();
  // Initialize to empty string to ensure SSR and initial client hydration match perfectly
  const [currentHash, setCurrentHash] = useState<string>("");
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Sync optimistic selection during render when pathname changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setPendingHref(null);
  }

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.location.hash) {
      queueMicrotask(() => {
        setCurrentHash(window.location.hash);
      });
    }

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
      window.removeEventListener("hashchange", onHashChange);
      observer?.disconnect();
    };
  }, [pathname]);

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

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setPendingHref(href);

    // Smooth in-page scrolling if already on homepage
    if (pathname === "/") {
      if (href === "/" || href === "/#hero") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setCurrentHash("");
        window.history.pushState(null, "", "/");
        return;
      }
      if (href === "/#work" || href === "#work") {
        e.preventDefault();
        const workEl = document.getElementById("work");
        if (workEl) {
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
        className={cn(
          tokens.components["nav-pill-group"],
          "flex items-center gap-1",
        )}
      >
        {links.map((link) => {
          const active = checkIsActive(link.href);

          return (
            <li key={link.href}>
              <NextLink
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
