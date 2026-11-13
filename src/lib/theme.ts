"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio_theme";
export const THEME_EVENT_NAME = "portfolio-theme-change";

export function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === "light" || val === "dark" || val === "system") return val;
  } catch {
    // Local storage unavailable
  }
  return "system";
}

export function getResolvedTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  const stored = getStoredTheme();
  if (stored === "dark") return "dark";
  if (stored === "light") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  if (isDark) {
    document.documentElement.classList.add("dark");
    document.documentElement.dataset.theme = "dark";
    document.documentElement.style.colorScheme = "dark";
  } else {
    document.documentElement.classList.remove("dark");
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }
}

export function setStoredTheme(theme: Theme): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    document.cookie = `${THEME_STORAGE_KEY}=${theme}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Local storage unavailable
  }

  applyTheme(theme);
  window.dispatchEvent(new CustomEvent(THEME_EVENT_NAME, { detail: theme }));
}

function subscribe(callback: () => void) {
  const handler = () => callback();
  window.addEventListener(THEME_EVENT_NAME, handler);
  window.addEventListener("storage", handler);

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const mediaHandler = () => {
    if (getStoredTheme() === "system") {
      applyTheme("system");
      callback();
    }
  };
  media.addEventListener("change", mediaHandler);

  return () => {
    window.removeEventListener(THEME_EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
    media.removeEventListener("change", mediaHandler);
  };
}

const emptySubscribe = () => () => {};

export function useTheme(): {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
} {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const theme = useSyncExternalStore(
    subscribe,
    getStoredTheme,
    () => "system" as Theme,
  );

  const resolvedTheme = useSyncExternalStore(
    subscribe,
    getResolvedTheme,
    () => "light" as ResolvedTheme,
  );

  useEffect(() => {
    const current = getStoredTheme();
    applyTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setStoredTheme(next);
  };

  return {
    theme: isMounted ? theme : "system",
    resolvedTheme: isMounted ? resolvedTheme : "light",
    setTheme: setStoredTheme,
    toggleTheme,
  };
}
