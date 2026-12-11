import Image from "next/image";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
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
import { cn } from "@/lib/cn";
import { getAdjacentTabs } from "@/lib/tab-navigation";

const GLYPHS = {
  github: BrandGitHub,
  x: BrandX,
} as const;

const HERO_TOP_LINKS = [
  { label: "Services", km: "សេវាកម្ម", href: "#services" },
  { label: "Work", km: "ស្នាដៃ", href: "#work" },
  { label: "About", km: "អំពីខ្ញុំ", href: "#about" },
  { label: "Contact", km: "ទំនាក់ទំនង", href: "#contact" },
] as const;

const HERO_BOTTOM_TABS = [
  { label: "Services", href: "#services", active: false },
  { label: "Work", href: "#work", active: true },
  { label: "About", href: "#about", active: false },
  { label: "Articles", href: "/articles", active: false },
] as const;

export async function Hero() {
  const { hero, site } = await getSiteData();
  const backdrop = JAPAN_BACKDROPS[0];
  const { prev: prevTab, next: nextTab } = getAdjacentTabs("/");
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

        <Link
          href={prevTab.href}
          variant="unstyled"
          aria-label={`Back to ${prevTab.label}`}
          title={`Back to ${prevTab.label}`}
          className={cn(
            tokens.overrides["japan-edge-prev"],
            tokens.overrides["japan-chevron-btn"],
            "hidden sm:inline-flex",
          )}
        >
          &lt;&lt;
        </Link>

        <Link
          href={nextTab.href}
          variant="unstyled"
          aria-label={`Next to ${nextTab.label}`}
          title={`Next to ${nextTab.label}`}
          className={cn(
            tokens.overrides["japan-edge-next"],
            tokens.overrides["japan-chevron-btn"],
            "hidden sm:inline-flex",
          )}
        >
          &gt;&gt;
        </Link>

        <Container className="relative z-20 flex flex-1 flex-col justify-between py-6 sm:py-9">
          {/* Top Stage Micro-Header */}
          <div className="flex items-center justify-between gap-6">
            <span className={tokens.overrides["japan-wordmark"]}>
              chearotha.
            </span>

            <nav
              aria-label="Portfolio sections"
              className="hidden sm:flex items-center gap-7"
            >
              {HERO_TOP_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  variant="unstyled"
                  className={tokens.overrides["japan-top-link"]}
                >
                  <Trans en={item.label} km={item.km} />
                </Link>
              ))}
            </nav>
          </div>

          {/* Left Editorial Stack Over Open Sky */}
          <div className="my-auto py-8 pl-2 sm:pl-10 lg:pl-8 max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className={tokens.overrides["japan-avatar-frame"]}>
                <Image
                  src={hero.portrait.src}
                  alt={hero.portrait.alt || "Chea Rotha"}
                  fill
                  priority
                  sizes="52px"
                  className={tokens.overrides["project-media-image"]}
                />
              </div>

              <h1 id={headingId("hero")} className={tokens.overrides["japan-title"]}>
                Chea Rotha
              </h1>
            </div>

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
                href={hero.secondary.href}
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

          {/* Bottom Panoramic Strip */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <Link
              href="#contact"
              variant="unstyled"
              aria-label="Jump to contact section"
              className={tokens.overrides["japan-chevron-btn"]}
            >
              &lt;&lt;
            </Link>

            <nav
              aria-label="Quick tracks"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6"
            >
              {HERO_BOTTOM_TABS.map((tab, idx) => (
                <span
                  key={tab.href}
                  className="inline-flex items-center gap-4 sm:gap-6"
                >
                  {idx > 0 ? (
                    <span
                      aria-hidden="true"
                      className={tokens.overrides["japan-nav-sep"]}
                    >
                      {"//"}
                    </span>
                  ) : null}
                  <Link
                    href={tab.href}
                    variant="unstyled"
                    className={
                      tab.active
                        ? tokens.overrides["japan-nav-active"]
                        : tokens.overrides["japan-nav-link"]
                    }
                  >
                    {tab.label}
                  </Link>
                </span>
              ))}
            </nav>

            <Link
              href="#services"
              variant="unstyled"
              aria-label="Jump to services section"
              className={tokens.overrides["japan-chevron-btn"]}
            >
              &gt;&gt;
            </Link>
          </div>
        </Container>
      </div>

      <div className="pb-12">
        <TrustBar />
      </div>
    </section>
  );
}
