import {
  listArticles,
  listCapabilities,
  listResearchPapers,
  listTechNews,
  listTutorials,
} from "@/lib/cms/admin-queries";
import { getSiteData } from "@/lib/cms/public";
import { buildLlmsTxt } from "@/lib/llms";
import { getNow } from "@/lib/now";

// GET route handlers default to dynamic since Next 15; force-static prerenders
// this, and the CMS tag on getSiteData() regenerates it on every admin save.
// revalidate keeps the computed role durations current between edits.
export const dynamic = "force-static";
export const revalidate = 86400;

// next.config.ts sends X-Content-Type-Options: nosniff on every path, so the
// Content-Type must be explicit or browsers download instead of display.
export async function GET(): Promise<Response> {
  const [data, allCaps, articles, tutorials, news, research] = await Promise.all([
    getSiteData(),
    listCapabilities(),
    listArticles({ status: "published" }),
    listTutorials({ status: "published" }),
    listTechNews({ status: "published" }),
    listResearchPapers({ status: "published" }),
  ]);
  const capabilities = allCaps.filter((c) => c.isVisible);
  return new Response(
    buildLlmsTxt(data, getNow(), { capabilities, articles, tutorials, news, research }),
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    },
  );
}
