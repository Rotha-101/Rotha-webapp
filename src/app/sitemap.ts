import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";
import { getSiteData } from "@/lib/cms/public";

// lastModified is the newest CMS edit, so crawlers see a real change date
// instead of the build time.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { lastModified } = await getSiteData();
  return [
    {
      url: SITE.url,
      lastModified: new Date(lastModified),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
