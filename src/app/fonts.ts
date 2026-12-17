import { Kantumruy_Pro, Oswald } from "next/font/google";

export const fontKhmer = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: false,
  adjustFontFallback: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

// Tall condensed display face for the Tokyo-editorial home page: the giant
// hero name, band headings and the contact banner. Latin only, so it preloads
// cheaply; Khmer copy keeps Kantumruy via the html[lang="km"] overrides.
export const fontTokyoDisplay = Oswald({
  variable: "--font-tokyo-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  fallback: ["Arial Narrow", "Roboto Condensed", "Impact", "sans-serif"],
});
