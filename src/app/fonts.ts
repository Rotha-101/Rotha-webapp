import { Kantumruy_Pro } from "next/font/google";

export const fontKhmer = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: false,
  adjustFontFallback: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
