import type { FaqContent, HeroContent, SiteContent, TechContent } from "@/content/types";

type JsonLdGraph = Record<string, unknown>;

// Pure functions of the CMS snapshot the layout already fetched.
// Fragment ids deliberately contain non-hex letters so scripts/check-tokens.mjs
// cannot mistake them for #rrggbb literals.
const personId = (site: SiteContent) => `${site.url}/#person`;
const profileId = (site: SiteContent) => `${site.url}/#profile`;
const faqId = (site: SiteContent) => `${site.url}/#faqpage`;

// Uploaded images are /uploads/... locally and absolute Blob URLs in
// production. new URL() leaves an absolute URL untouched and absolutises a
// relative one — schema.org consumers reject relative URLs.
const absolute = (site: SiteContent, path: string): string =>
  new URL(path, site.url).toString();

export function buildPersonGraph({
  site,
  hero,
  tech,
}: {
  site: SiteContent;
  hero: HeroContent;
  tech: TechContent;
}): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": profileId(site),
    url: site.url,
    name: site.title,
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": personId(site),
      name: site.name,
      jobTitle: site.jobTitle,
      description: site.description,
      url: site.url,
      image: absolute(site, hero.portrait.src.src),
      email: site.email,
      telephone: site.phoneLabel,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.locality,
        addressRegion: site.region,
        addressCountry: site.countryCode,
      },
      sameAs: site.social.map((link) => link.href),
      knowsAbout: tech.groups.flatMap((group) =>
        group.items.map((item) => item.name),
      ),
    },
  };
}

export function buildFaqGraph(site: SiteContent, faq: FaqContent): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": faqId(site),
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// JSON.stringify does not escape "<", so a "</script>" inside any content string
// would close the tag early. The Next JSON-LD guide's documented scrub. This
// matters more now that the copy is typed into an admin form.
export function jsonLdScript(graph: JsonLdGraph): string {
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
