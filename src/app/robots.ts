import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // The admin also sends noindex (metadata + X-Robots-Tag from proxy.ts);
    // this keeps well-behaved crawlers from requesting it at all.
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
