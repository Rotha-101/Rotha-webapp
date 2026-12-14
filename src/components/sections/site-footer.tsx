import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { Container } from "@/components/primitives/container";
import { FooterSketchBackdrop } from "@/components/primitives/footer-sketch-backdrop";
import { Link } from "@/components/primitives/link";
import { SocialList } from "@/components/primitives/social-list";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";
import { getNow } from "@/lib/now";

// Keyed by the profile's icon name, not the link label: renaming "GitHub" in
// the admin must not silently drop its glyph.
const BRAND_GLYPHS = {
  github: BrandGitHub,
  x: BrandX,
} as const;

const ROW_CLASS = cn(
  tokens.overrides["footer-link"],
  tokens.overrides["footer-link-hover"],
  tokens.overrides["focus-ring-dark"],
);

// mailto:, tel: and a downloadable file are handoffs, not navigations, so
// Link's new-tab treatment and its screen-reader notice would be wrong.
const isHandoff = (href: string) =>
  href.startsWith("mailto:") ||
  href.startsWith("tel:") ||
  href.startsWith("/files/");

import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";

const FOOTER_LINKS_KM: Record<string, string> = {
  Home: "ទំព័រដើម",
  Services: "សេវាកម្ម",
  Work: "គម្រោង",
  About: "អំពីខ្ញុំ",
  Tools: "ឧបករណ៍",
  Experience: "បទពិសោធន៍",
  Recognition: "ការវាយតម្លៃ",
  FAQ: "សំណួរញឹកញាប់",
  Research: "ការស្រាវជ្រាវ",
  Contact: "ទំនាក់ទំនង",
  "Download CV": "ទាញយក CV",
  "Download CV (PDF)": "ទាញយក CV (PDF)",
  Email: "អ៊ីមែល",
  Phone: "ទូរស័ព្ទ",
};

const FOOTER_HEADINGS_KM: Record<string, string> = {
  sections: "ផ្នែកនានា",
  resources: "ឯកសារ & ធនធាន",
  connect: "ទំនាក់ទំនង",
};

// Not a Section: that requires a SectionId and there is no `footer` entry in
// SECTION_IDS. A real <footer> is already the contentinfo landmark.
export async function SiteFooter() {
  const { footer, site } = await getSiteData();
  const km = TRANSLATIONS.km.footer;
  const availability = site.availability;
  // A footer link is a social icon when its href is one of the profile's
  // social links.
  const socialByHref = new Map(site.social.map((social) => [social.href as string, social]));

  return (
    <footer
      aria-label={footer.landmarkLabel}
      className={cn(tokens.components["footer"], tokens.overrides["footer-sketch"])}
    >
      <FooterSketchBackdrop />
      <Container className={tokens.overrides["footer-content"]}>
        <div className={tokens.layout["footer-grid"]}>
          <div className="flex flex-col items-start gap-4">
            <p className={tokens.overrides["wordmark-dark"]}>
              {footer.brand.wordmark}
            </p>
            <Text
              variant="body-sm"
              tone="on-dark-soft"
              className="max-w-xs text-pretty"
            >
              <Trans en={footer.brand.tagline} km={km.tagline} />
            </Text>
            <Text variant="body-sm" tone="on-dark-soft">
              <Trans en={footer.brand.location} km={km.location} />
            </Text>
            <p className={tokens.overrides["availability-pill-dark"]}>
              <span
                aria-hidden="true"
                className={
                  availability.available
                    ? tokens.overrides["availability-dot"]
                    : tokens.overrides["availability-dot-muted"]
                }
              />
              <Text as="span" variant="body-sm" tone="on-dark-soft">
                <Trans
                  en={availability.label}
                  km={TRANSLATIONS.km.hero.availability}
                />
              </Text>
            </p>
          </div>

          {footer.columns.map((column) => {
            const socials = column.links.flatMap((link) => {
              const social = socialByHref.get(link.href);
              return social
                ? [
                    {
                      label: link.label,
                      href: link.href,
                      Glyph: BRAND_GLYPHS[social.icon],
                    },
                  ]
                : [];
            });
            const rows = column.links.filter(
              (link) => !socialByHref.has(link.href),
            );

            return (
              <div key={column.id} className="flex flex-col items-start gap-4">
                <h2 className={tokens.overrides["footer-heading"]}>
                  <Trans
                    en={column.heading}
                    km={FOOTER_HEADINGS_KM[column.id] ?? column.heading}
                  />
                </h2>
                <ul role="list" className="flex flex-col gap-3">
                  {rows.map((link) => (
                    <li key={link.href}>
                      {isHandoff(link.href) ? (
                        <a
                          href={link.href}
                          download={
                            link.href.startsWith("/files/") || undefined
                          }
                          className={ROW_CLASS}
                        >
                          <Trans
                            en={link.label}
                            km={FOOTER_LINKS_KM[link.label] ?? link.label}
                          />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          variant="unstyled"
                          className={ROW_CLASS}
                        >
                          <Trans
                            en={link.label}
                            km={FOOTER_LINKS_KM[link.label] ?? link.label}
                          />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                {socials.length > 0 ? (
                  <SocialList items={socials} tone="dark" className="-ml-3" />
                ) : null}
              </div>
            );
          })}
        </div>

        <div className={cn(tokens.overrides["footer-divider"], "mt-12 pt-8")}>
          <Text variant="body-sm" tone="on-dark-soft" className="text-pretty">
            <span className="lang-en">
              {footer.copyright.symbol} {getNow().getUTCFullYear()}{" "}
              {footer.copyright.owner} {footer.copyright.separator}{" "}
              {footer.copyright.segments.map((segment) =>
                typeof segment === "string" ? (
                  segment
                ) : (
                  <Link
                    key={segment.href}
                    href={segment.href}
                    variant="unstyled"
                    className={cn(ROW_CLASS, "underline underline-offset-4")}
                  >
                    {segment.text}
                  </Link>
                ),
              )}
            </span>
            <span className="lang-km">
              {footer.copyright.symbol} {getNow().getUTCFullYear()}{" "}
              {footer.copyright.owner} {footer.copyright.separator}{" "}
              {km.copyright.prefix}
              <Link
                href="https://capred.org/news/australia-is-supporting-women-powering-cambodias-clean-energy-transition"
                variant="unstyled"
                className={cn(ROW_CLASS, "underline underline-offset-4")}
              >
                {km.copyright.credit}
              </Link>
              .
            </span>
          </Text>
        </div>
      </Container>
    </footer>
  );
}
