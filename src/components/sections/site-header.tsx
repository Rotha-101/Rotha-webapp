import Image from "next/image";

import { HeaderNav } from "@/components/islands/header-nav";
import { LanguageSwitcher } from "@/components/islands/language-switcher";
import { MobileNav } from "@/components/islands/mobile-nav";
import { ThemeToggle } from "@/components/islands/theme-toggle";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { Trans } from "@/components/primitives/trans";
import { NAV } from "@/content/nav";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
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
  "/courses": "វគ្គសិក្សា",
  "/news": "ព័ត៌មាន",
  "/resources": "ឯកសារ",
  "/research": "ការស្រាវជ្រាវ",
};

export async function SiteHeader() {
  const { hero } = await getSiteData();

  const bilingualLinks = NAV.links.map((link) => ({
    href: link.href,
    label: <Trans en={link.label} km={NAV_LINKS_KM[link.href] ?? link.label} />,
  }));

  const bilingualCv = {
    href: NAV.cv.href,
    label: <Trans en={NAV.cv.label} km={TRANSLATIONS.km.nav.cv} />,
  };

  const bilingualCta = {
    href: NAV.cta.href,
    label: <Trans en={NAV.cta.label} km={TRANSLATIONS.km.nav.cta} />,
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
    // The hairline is always on. Showing it only after scroll would cost a
    // client component with a scroll listener, and a page opened part-way
    // down would render wrong until the first scroll event.
    <header
      className={cn(
        "sticky top-0 z-40 w-full",
        tokens.components["top-nav"],
        tokens.overrides["hairline-bottom"],
      )}
    >
      {/* h-full, not a second h-16: the height comes from the top-nav token. */}
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href={NAV.wordmark.href}
          variant="unstyled"
          aria-label="Chea Rotha — Home"
          className={cn(
            tokens.overrides["wordmark-avatar"],
            tokens.overrides["focus-ring"],
          )}
        >
          {avatarMark}
        </Link>

        <HeaderNav links={bilingualLinks} landmarkLabel={NAV.landmarkLabel} />

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />

          {/* Raw <a download>, not Link: the CV must download, not navigate,
              and Link has no download prop. */}
          <Button
            variant="secondary"
            asChild
            className={cn("hidden lg:inline-flex", tokens.overrides["header-action"])}
          >
            <a href={NAV.cv.href} download>
              {bilingualCv.label}
            </a>
          </Button>
          <Button
            variant="primary"
            asChild
            className={cn("hidden md:inline-flex", tokens.overrides["header-action"])}
          >
            <a href={NAV.cta.href}>{bilingualCta.label}</a>
          </Button>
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
      </Container>
    </header>
  );
}
