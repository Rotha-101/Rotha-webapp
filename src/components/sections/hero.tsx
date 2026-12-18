import { HeroSlideshow } from "@/components/islands/hero-slideshow";
import { headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Trans } from "@/components/primitives/trans";
import { TrustBar } from "@/components/sections/trust-bar";
import { CAPABILITIES } from "@/content/capabilities";
import { HERO_SLIDES } from "@/content/placeholders";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

// Tokyo-reference hero: full-bleed crossfading Japan backdrop, giant condensed
// caps name, the vertical 01–05 pager on the right, and three "learn more"
// teasers sitting on a hairline with a rust accent segment. The subhead,
// availability, location and social links that used to live here are shown
// by the About and Contact bands (and the footer) further down.
export async function Hero() {
  const { hero } = await getSiteData();
  const kmCapabilities = TRANSLATIONS.km.capabilities.items;

  return (
    <section
      id="hero"
      aria-labelledby={headingId("hero")}
      className={tokens.overrides["tokyo-hero"]}
    >
      <HeroSlideshow slides={HERO_SLIDES} />

      <Container className={tokens.overrides["tokyo-hero-content"]}>
        <div className={tokens.overrides["tokyo-hero-main"]}>
          <p className={tokens.overrides["tokyo-hero-eyebrow"]}>
            <Trans en={hero.eyebrow} km={TRANSLATIONS.km.hero.eyebrow} />
          </p>

          {/* Bilingual name: "Chea Rotha" / "ជា រដ្ឋា", toggled by html[lang]
              like every Trans. The line spans only break the name the way the
              reference stacks "VISIT / TOKYO"; the space between them keeps
              the accessible name two words. */}
          <h1 id={headingId("hero")} className={tokens.overrides["tokyo-hero-title"]}>
            <Trans
              en={
                <>
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>Chea</span>{" "}
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>Rotha</span>
                </>
              }
              km={
                <>
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>ជា</span>{" "}
                  <span className={tokens.overrides["tokyo-hero-title-line"]}>រដ្ឋា</span>
                </>
              }
            />
          </h1>
        </div>

        <div className={tokens.overrides["tokyo-teasers-wrap"]}>
          <ul role="list" className={tokens.overrides["tokyo-teasers"]}>
            {CAPABILITIES.items.map((item) => (
              <li key={item.id} className={tokens.overrides["tokyo-teaser"]}>
                <p className={tokens.overrides["tokyo-teaser-body"]}>
                  <Trans en={item.title} km={kmCapabilities[item.id]?.title ?? item.title} />
                </p>
                <a
                  href="#services"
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
