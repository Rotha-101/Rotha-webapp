import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";
import { getSiteData } from "@/lib/cms/public";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { site } = await getSiteData();
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: SITE.themeColor,
    theme_color: SITE.themeColor,
    icons: [
      { src: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      // Separate file, not `purpose: "any maskable"` on one: Android crops a
      // maskable icon to the middle 80%, so a single dual-purpose file is
      // either padded wrong unmasked or clipped when masked.
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
