import type { MetadataRoute } from "next";

import { SITE } from "@/content/site";
import {
  listArticles,
  listResearchPapers,
  listTechNews,
  listTutorials,
} from "@/lib/cms/admin-queries";
import { getSiteData } from "@/lib/cms/public";

// Dynamic sitemap listing the home page, all public hub pages, and every
// published article, tutorial, news item, and research paper from PostgreSQL.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ lastModified }, articles, tutorials, news, papers] = await Promise.all([
    getSiteData(),
    listArticles({ status: "published" }),
    listTutorials({ status: "published" }),
    listTechNews({ status: "published" }),
    listResearchPapers({ status: "published" }),
  ]);

  const baseDate = new Date(lastModified);

  return [
    {
      url: SITE.url,
      lastModified: baseDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["/articles", "/tutorials", "/news", "/resources", "/projects", "/research"].map(
      (route) => ({
        url: `${SITE.url}${route}`,
        lastModified: baseDate,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }),
    ),
    ...articles.map((item) => ({
      url: `${SITE.url}/articles/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...tutorials.map((item) => ({
      url: `${SITE.url}/tutorials/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...news.map((item) => ({
      url: `${SITE.url}/news/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...papers.map((item) => ({
      url: `${SITE.url}/research/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
