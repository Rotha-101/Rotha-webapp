import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge does not read globals.css, so it takes a custom size like
// `text-caption` for a text COLOUR and silently drops the real colour beside
// it (e.g. text-fg-on-emphasis on a small primary button). Keep this list in
// step with the --text-* font-size variables in globals.css @theme.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "title-lg", "title-md", "title-card", "title-sm", "body", "caption"],
    },
  },
});

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
