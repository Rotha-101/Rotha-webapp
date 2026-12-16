import Image from "next/image";

import { BRAND_GLYPHS as GLYPHS } from "@/components/icons/brand";
import { JapanStageEdgeNav } from "@/components/islands/japan-stage-edge-nav";
import { headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { JapanVerticalQuote } from "@/components/primitives/japan-vertical-quote";
import { Link } from "@/components/primitives/link";
import { Trans } from "@/components/primitives/trans";
import { TrustBar } from "@/components/sections/trust-bar";
import { JAPAN_BACKDROPS } from "@/content/placeholders";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";

export async function Hero() {
  const { hero, site } = await getSiteData();
  const backdrop = JAPAN_BACKDROPS[0];
  const socials = site.social.map((social) => ({
    label: social.label,
    href: social.href,
    Glyph: GLYPHS[social.icon],
  }));

  return (
    <section
      id="hero"
      aria-labelledby={headingId("hero")}
      className={tokens.overrides["band-canvas"]}
    >
      <div className={tokens.overrides["japan-stage"]}>
        <Image
          src={backdrop.src}
          alt={backdrop.alt}
          fill
          priority
          sizes="100vw"
          unoptimized
          className={tokens.overrides["japan-stage-bg"]}
        />

        <div aria-hidden="true" className={tokens.overrides["japan-stage-scrim"]} />
        <JapanVerticalQuote />
        <JapanStageEdgeNav initialPathname="/" />

        <Container className="relative z-20 flex flex-1 flex-col justify-center py-10 sm:py-14">
          {/* Left Editorial Stack Over Open Sky */}
          <div className="my-auto py-8 pl-2 sm:pl-10 lg:pl-8 max-w-2xl flex flex-col gap-5">
            <h1 id={headingId("hero")} className={tokens.overrides["japan-title"]}>
              Chea Rotha
            </h1>

            <p className={tokens.overrides["japan-body"]}>
              <Trans en={hero.subhead} km={TRANSLATIONS.km.hero.subhead} />
            </p>

            <div className="flex items-center gap-4 pt-1">
              <span
                aria-hidden="true"
                className={tokens.overrides["japan-accent-rule"]}
              />
              <h2 className={tokens.overrides["japan-subhead"]}>
                <Trans
                  en="Data Scientist & Machine Learning Engineer"
                  km={TRANSLATIONS.km.hero.terminal.statusValue}
                />
              </h2>
            </div>

            <p className={tokens.overrides["japan-body-muted"]}>
              <Trans en={hero.eyebrow} km={TRANSLATIONS.km.hero.eyebrow} />
              {" · "}
              <Trans
                en={site.availability.label}
                km={TRANSLATIONS.km.hero.availability}
              />
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
              <Link
                href={hero.primary.href}
                variant="unstyled"
                className={tokens.overrides["japan-cta-link"]}
              >
                <span>
                  <Trans en={hero.location} km={TRANSLATIONS.km.hero.location} />
                  {" — "}
                </span>
                <span className={tokens.overrides["japan-cta-underline"]}>
                  <Trans en={hero.primary.label} km={TRANSLATIONS.km.hero.primary} />
                </span>
              </Link>

              <Link
                href={hero.secondary.href === "#work" ? "/projects" : hero.secondary.href}
                variant="unstyled"
                className={tokens.overrides["japan-top-link"]}
              >
                <Trans
                  en={`${hero.secondary.label} →`}
                  km={`${TRANSLATIONS.km.hero.secondary} →`}
                />
              </Link>

              {socials.length > 0 ? (
                <div className="flex items-center gap-4">
                  {socials.map(({ label, href, Glyph }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={tokens.overrides["japan-top-link"]}
                    >
                      <Glyph className="size-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </div>

      <div className="pb-12">
        <TrustBar />
      </div>
    </section>
  );
}
