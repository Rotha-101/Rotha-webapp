import { SiteAnalytics } from "@/components/sections/site-analytics";
import { SiteChrome } from "@/components/sections/site-chrome";
import { getSiteData } from "@/lib/cms/public";
import { buildFaqGraph, buildPersonGraph, jsonLdScript } from "@/lib/json-ld";

// The public site's frame. A route group, so the URL is still "/" — it exists
// to keep the header, footer, JSON-LD and analytics off the admin.
export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { site, hero, tech, faq } = await getSiteData();

  return (
    <>
      <SiteChrome>{children}</SiteChrome>
      {/* Native script, not next/script: JSON-LD is data, not executable code
          (per the Next json-ld guide). Two separate graphs so a malformed FAQ
          block cannot invalidate the Person block in one validator pass. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(buildPersonGraph({ site, hero, tech })),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(buildFaqGraph(site, faq)) }}
      />
      <SiteAnalytics />
    </>
  );
}
