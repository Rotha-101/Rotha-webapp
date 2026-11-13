"use client";

import { useEffect, useSyncExternalStore } from "react";

import { TRANSLATIONS, type Locale } from "@/content/translations";

export const STORAGE_KEY = "portfolio_lang";
export const DEFAULT_LOCALE: Locale = "en";
const EVENT_NAME = "portfolio-lang-change";

export function getStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === "km" || val === "en") return val;
    // Check documentElement lang if set by early head script
    const docLang = document.documentElement.lang;
    if (docLang === "km" || docLang === "en") return docLang;
  } catch {
    // Local storage unavailable
  }
  return DEFAULT_LOCALE;
}

export function setStoredLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, locale);
    document.cookie = `${STORAGE_KEY}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Local storage unavailable
  }

  document.documentElement.lang = locale;

  // Update document title and description
  const meta = TRANSLATIONS[locale].meta;
  if (meta?.title) {
    document.title = meta.title;
  }
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl && meta?.description) {
    descEl.setAttribute("content", meta.description);
  }

  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: locale }));
}

function subscribe(callback: () => void) {
  const handler = () => callback();
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}

const emptySubscribe = () => () => {};

export function useLanguage(): [Locale, (next: Locale) => void] {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const locale = useSyncExternalStore(
    subscribe,
    getStoredLocale,
    () => DEFAULT_LOCALE,
  );

  useEffect(() => {
    // Sync document attributes with current stored locale
    const stored = getStoredLocale();
    if (document.documentElement.lang !== stored) {
      document.documentElement.lang = stored;
    }
  }, []);

  return [isMounted ? locale : DEFAULT_LOCALE, setStoredLocale];
}
