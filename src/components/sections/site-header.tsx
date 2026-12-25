import Image from "next/image";

import { HeaderNav } from "@/components/islands/header-nav";
import { LanguageSwitcher } from "@/components/islands/language-switcher";
import { MobileNav } from "@/components/islands/mobile-nav";
import { ThemeToggle } from "@/components/islands/theme-toggle";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { Trans } from "@/components/primitives/trans";
import { NAV } from "@/content/nav";
import { TRANSLATIONS } from "@/content/translations";
import type { Href } from "@/content/types";
import * as tokens from "@/design/tokens";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const NAV_LINKS_KM: Record<string, string> = {
  "#services": TRANSLATIONS.km.nav.services,
  "#work": TRANSLATIONS.km.nav.work,
  "#about": TRANSLATIONS.km.nav.about,
  "#experience": TRANSLATIONS.km.nav.experience,
  "#testimonials": TRANSLATIONS.km.nav.testimonials,
  "/#work": TRANSLATIONS.km.nav.work,
  "/projects": TRANSLATIONS.km.nav.work,
  "/": "ទំព័រដើម",
  "/#hero": "ទំព័រដើម",
  "/articles": "អត្ថបទ",
  "/tutorials": "មេរៀន",
  "/news": "ព័ត៌មាន",
  "/resources": "ឯកសារ",
  "/research": "ការស្រាវជ្រាវ",
};

export async function SiteHeader() {
  const siteData = await getSiteData();
  const { hero } = siteData;
  const appearance = resolveAppearance(siteData.appearance);

  const bilingualLinks = NAV.links.map((link) => ({
    href: link.href,
    label: <Trans en={link.label} km={NAV_LINKS_KM[link.href] ?? link.label} />,
  }));

  const bilingualCv = {
    href: (appearance.cvHref || NAV.cv.href) as Href,
    label: (
      <Trans
        en={appearance.cvLabel || NAV.cv.label}
        km={TRANSLATIONS.km.nav.cv}
      />
    ),
  };

  const bilingualCta = {
    href: (appearance.ctaHref || NAV.cta.href) as Href,
    label: (
      <Trans
        en={appearance.ctaLabel || NAV.cta.label}
        km={TRANSLATIONS.km.nav.cta}
      />
    ),
  };

  const avatarMark = (
    <Image
      src={hero.portrait.src}
      alt={hero.portrait.alt || "Chea Rotha"}
      fill
      priority
      sizes="36px"
      className={tokens.overrides["project-media-image"]}
    />
  );

  const bilingualWordmark = {
    href: NAV.wordmark.href,
    label: avatarMark,
  };

  return (
    // Transparent over every page's photo hero, frosted surface once scrolled
    // (HeaderScrollState sets data-scrolled; globals.css also makes it solid
    // on pages without a photo hero). Inherits light/dark theme from <html>.
    <header id="site-header" className={tokens.overrides["site-header"]}>
      <Container className="h-full">
        <div className={tokens.overrides["site-header-inner"]}>
          <Link
            href={NAV.wordmark.href}
            variant="unstyled"
            aria-label="Chea Rotha — Home"
            className={cn(tokens.overrides["tokyo-brand"], tokens.overrides["focus-ring"])}
          >
            <span className={tokens.overrides["tokyo-brand-avatar"]}>{avatarMark}</span>
            <span aria-hidden="true" className={tokens.overrides["tokyo-brand-text"]}>
              Chea Rotha
            </span>
          </Link>

          <HeaderNav links={bilingualLinks} landmarkLabel={NAV.landmarkLabel} />

          <div className={tokens.overrides["tokyo-header-actions"]}>
            <LanguageSwitcher />
            <ThemeToggle variant="tokyo" />

            {/* Raw <a download>, not Link: the CV must download, not navigate,
                and Link has no download prop. Both actions stay >= 24px tall
                (WCAG 2.5.8 AA). */}
            <a
              href={bilingualCv.href}
              download
              className={cn(
                tokens.overrides["tokyo-header-action"],
                tokens.overrides["tokyo-header-action-cv"],
                tokens.overrides["focus-ring"],
              )}
            >
              {bilingualCv.label}
            </a>
            <a
              href={bilingualCta.href}
              className={cn(
                tokens.overrides["tokyo-header-action"],
                tokens.overrides["tokyo-header-action-cta"],
                tokens.overrides["focus-ring"],
              )}
            >
              {bilingualCta.label}
            </a>
            <MobileNav
              wordmark={bilingualWordmark}
              links={bilingualLinks}
              cv={bilingualCv}
              cta={bilingualCta}
              openLabel={NAV.menuOpenLabel}
              closeLabel={NAV.menuCloseLabel}
              title={NAV.menuTitle}
              className="md:hidden"
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
