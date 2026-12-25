"use client";

import { useEffect, useMemo, useRef } from "react";

import { sanitizeBookHtml } from "@/lib/tutorials/sanitize-html";

interface BookContentEnhancerProps {
  tutorialSlug: string;
  chapterSlug: string;
  html: string;
}

interface MermaidApi {
  initialize: (config: Record<string, unknown>) => void;
  run: (opts: { nodes: HTMLElement[]; suppressErrors?: boolean }) => Promise<void>;
}

declare global {
  interface Window {
    mermaid?: MermaidApi;
  }
}

const MERMAID_SCRIPT_SRC =
  "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js";
const MERMAID_SCRIPT_INTEGRITY =
  "sha384-rbtjAdnIQE/aQJGEgXrVUlMibdfTSa4PQju4HDhN3sR2PmaKFzhEafuePsl9H/9I";
const KATEX_CSS_HREF =
  "https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/katex.min.css";
const KATEX_CSS_INTEGRITY =
  "sha384-zh0CIslj+VczCZtlzBcjt5ppRcsAmDnRem7ESsYwWwg3m/OaJ2l4x7YBZl9Kxxib";

function ensureKatexStylesheet() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`link[href="${KATEX_CSS_HREF}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = KATEX_CSS_HREF;
  link.integrity = KATEX_CSS_INTEGRITY;
  link.crossOrigin = "anonymous";
  document.head.appendChild(link);
}

let mermaidLoadPromise: Promise<MermaidApi | null> | null = null;

function ensureMermaid(): Promise<MermaidApi | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.mermaid) return Promise.resolve(window.mermaid);
  if (mermaidLoadPromise) return mermaidLoadPromise;

  mermaidLoadPromise = new Promise<MermaidApi | null>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${MERMAID_SCRIPT_SRC}"]`,
    );
    const finish = () => {
      const api = window.mermaid ?? null;
      if (api) {
        api.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          look: "handDrawn",
          handDrawnSeed: 11,
          theme: "base",
          fontFamily: '"Kantumruy Pro", "Segoe UI", sans-serif',
          flowchart: {
            htmlLabels: true,
            curve: "basis",
            useMaxWidth: true,
            nodeSpacing: 30,
            rankSpacing: 32,
            padding: 9,
            wrappingWidth: 280,
          },
          sequence: {
            useMaxWidth: true,
            mirrorActors: false,
            messageMargin: 30,
            boxMargin: 6,
            noteMargin: 8,
            actorMargin: 40,
          },
        });
      }
      resolve(api);
    };

    if (existing) {
      if (window.mermaid) {
        finish();
      } else {
        existing.addEventListener("load", finish, { once: true });
        existing.addEventListener("error", () => resolve(null), { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.src = MERMAID_SCRIPT_SRC;
    script.integrity = MERMAID_SCRIPT_INTEGRITY;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.addEventListener("load", finish, { once: true });
    script.addEventListener("error", () => resolve(null), { once: true });
    document.head.appendChild(script);
  });

  return mermaidLoadPromise;
}

export function BookContentEnhancer({
  tutorialSlug,
  chapterSlug,
  html,
}: BookContentEnhancerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const safeHtml = useMemo(() => sanitizeBookHtml(html), [html]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // 0. Load KaTeX stylesheet on demand when pre-rendered math exists
    if (root.querySelector(".katex")) {
      ensureKatexStylesheet();
    }

    // 1. Wire interactive checklists (ul.checks > li) persisted in localStorage
    const checkKey = `tutorial_checks_${tutorialSlug}_${chapterSlug}`;
    let savedChecks: number[] = [];
    try {
      const raw = window.localStorage.getItem(checkKey);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        savedChecks = parsed.filter((x): x is number => typeof x === "number");
      }
    } catch {
      savedChecks = [];
    }

    const items = Array.from(root.querySelectorAll<HTMLLIElement>("ul.checks > li"));
    const cleanups: Array<() => void> = [];

    items.forEach((li, idx) => {
      li.setAttribute("role", "checkbox");
      li.setAttribute("tabindex", "0");
      const checked = savedChecks.includes(idx);
      li.classList.toggle("done", checked);
      li.setAttribute("aria-checked", checked ? "true" : "false");

      const toggle = () => {
        const nextChecked = !li.classList.contains("done");
        li.classList.toggle("done", nextChecked);
        li.setAttribute("aria-checked", nextChecked ? "true" : "false");
        const nextSaved = items
          .map((el, i) => (el.classList.contains("done") ? i : -1))
          .filter((i) => i >= 0);
        try {
          window.localStorage.setItem(checkKey, JSON.stringify(nextSaved));
        } catch {
          // Ignore storage quota errors
        }
      };

      const onClick = () => toggle();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          toggle();
        }
      };

      li.addEventListener("click", onClick);
      li.addEventListener("keydown", onKeyDown);
      cleanups.push(() => {
        li.removeEventListener("click", onClick);
        li.removeEventListener("keydown", onKeyDown);
      });
    });

    // 2. Render Mermaid flowcharts cleanly if any exist in this chapter
    const mermaidNodes = Array.from(
      root.querySelectorAll<HTMLElement>("pre.mermaid"),
    ).filter((node) => !node.getAttribute("data-processed"));
    let cancelled = false;

    if (mermaidNodes.length > 0) {
      void ensureMermaid().then(async (mermaid) => {
        if (cancelled || !mermaid) return;
        try {
          await mermaid.run({ nodes: mermaidNodes, suppressErrors: true });
          root.querySelectorAll<SVGElement>("figure.mm svg").forEach((svg) => {
            svg.style.maxWidth = "100%";
            svg.style.height = "auto";
          });
        } catch {
          // Leave readable Mermaid source pre intact on failure
        }
      });
    }

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, [tutorialSlug, chapterSlug, safeHtml]);

  return (
    <div
      ref={containerRef}
      className="tokyo-book-body"
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
