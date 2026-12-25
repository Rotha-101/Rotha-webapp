import { HeroSlideshow } from "@/components/islands/hero-slideshow";
import { headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Trans } from "@/components/primitives/trans";
import { TrustBar } from "@/components/sections/trust-bar";
import { CAPABILITIES } from "@/content/capabilities";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { listCapabilities } from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

export async function Hero() {
  const [siteData, dbCaps] = await Promise.all([
    getSiteData(),
    listCapabilities(),
  ]);
  const { hero } = siteData;
  const appearance = resolveAppearance(siteData.appearance);
  const kmCapabilities = TRANSLATIONS.km.capabilities.items;
  const visibleCaps = dbCaps.filter((c) => c.isVisible).slice(0, 3);
  const teasers = visibleCaps.length
    ? visibleCaps.map((c) => ({
        id: c.id,
        title: c.title,
        titleKm: c.titleKm || c.title,
        href: c.href || "#services",
      }))
    : CAPABILITIES.items.map((item) => ({
        id: item.id,
        title: item.title,
        titleKm: kmCapabilities[item.id]?.title ?? item.title,
        href: "#services",
      }));

  const slides = appearance.heroSlides.map((s) => ({
    src: s.src,
    alt: s.alt,
    width: 1920,
    height: 1080,
  }));

  return (
    <section
      id="hero"
      aria-labelledby={headingId("hero")}
      className={tokens.overrides["tokyo-hero"]}
    >
      <HeroSlideshow slides={slides} />

      <Container className={tokens.overrides["tokyo-hero-content"]}>
        <div className={tokens.overrides["tokyo-hero-main"]}>
          <p className={tokens.overrides["tokyo-hero-eyebrow"]}>
            <Trans en={hero.eyebrow} km={TRANSLATIONS.km.hero.eyebrow} />
          </p>

          <h1 id={headingId("hero")} className={tokens.overrides["tokyo-hero-title"]}>
            <Trans
              en={
                <>
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>
                    {appearance.heroFirstNameEn}
                  </span>{" "}
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>
                    {appearance.heroLastNameEn}
                  </span>
                </>
              }
              km={
                <>
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>
                    {appearance.heroFirstNameKm}
                  </span>{" "}
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>
                    {appearance.heroLastNameKm}
                  </span>
                </>
              }
            />
          </h1>
        </div>

        <div className={tokens.overrides["tokyo-teasers-wrap"]}>
          <ul role="list" className={tokens.overrides["tokyo-teasers"]}>
            {teasers.map((item) => (
              <li key={item.id} className={tokens.overrides["tokyo-teaser"]}>
                <p className={tokens.overrides["tokyo-teaser-body"]}>
                  <Trans en={item.title} km={item.titleKm} />
                </p>
                <a
                  href={item.href}
                  className={cn(
                    tokens.overrides["tokyo-more-link"],
                    tokens.overrides["focus-ring-inline"],
                  )}
                >
                  <Trans en="Learn more" km="ស្វែងយល់បន្ថែម" />
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className={tokens.overrides["tokyo-rule"]}>
            <span className={tokens.overrides["tokyo-rule-accent"]} />
          </div>
        </div>
      </Container>

      <TrustBar />
    </section>
  );
}
