import "server-only";

import { getSiteData } from "@/lib/cms/public";
import type { SiteData } from "@/lib/cms/mappers";

export class SiteService {
  /**
   * Returns the single unified cached SiteData snapshot for public consumption.
   * Cached with unstable_cache and tagged with 'cms'.
   */
  async getPublicSiteData(): Promise<SiteData> {
    return getSiteData();
  }
}

export const siteService = new SiteService();
