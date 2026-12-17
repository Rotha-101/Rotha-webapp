import { Kantumruy_Pro, Oswald, Yomogi, Yuji_Boku } from "next/font/google";

export const fontKhmer = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: false,
  adjustFontFallback: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

// Bold brush calligraphy (thick wet strokes, dry-brush tails) for the
// tategaki quote on the Japan stages, set white over a red ink splatter.
// Google serves the Japanese glyphs as numbered unicode-range slices on top of
// the declared subset; preload is off so only the slices the quote uses load.
export const fontJapanBrush = Yuji_Boku({
  variable: "--font-japan-brush",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  preload: false,
  adjustFontFallback: false,
  fallback: ["Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", "serif"],
});

// Loose, pen-scribbled Japanese handwriting for the samurai scroll quote,
// matching its hand-drawn outlines. Yomogi ships one weight only: the main
// column gets its heft from a thin text-stroke in globals.css, never a faux bold.
export const fontJapanSketch = Yomogi({
  variable: "--font-japan-sketch",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  preload: false,
  adjustFontFallback: false,
  fallback: ["Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", "serif"],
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
