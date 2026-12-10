import Image from "next/image";
import { LocationIcon } from "@primer/octicons-react";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { SocialList } from "@/components/primitives/social-list";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TrustBar } from "@/components/sections/trust-bar";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const GLYPHS = {
  github: BrandGitHub,
  x: BrandX,
} as const;

export async function Hero() {
  const { hero, site } = await getSiteData();
  const socials = site.social.map((social) => ({
    label: social.label,
    href: social.href,
    Glyph: GLYPHS[social.icon],
  }));

  return (
    <Section id="hero" surface="canvas" labelledBy={headingId("hero")}>
      <Container>
        <div className={tokens.layout["hero-grid"]}>
          {/* Column 1: Framed Portrait */}
          <div
            className={cn(
              tokens.layout["hero-col-mockup"],
              "order-2 lg:order-1 flex justify-center lg:justify-start items-center",
            )}
          >
            <div className={cn("relative aspect-square w-72 sm:w-80 mx-auto", tokens.overrides["photo-frame"])}>
              <Image
                src={hero.portrait.src}
                alt={hero.portrait.alt || "Chea Rotha"}
                fill
                priority
                sizes="(max-width: 640px) 288px, 320px"
                className={tokens.overrides["hero-blob-image"]}
              />
            </div>
          </div>

          {/* Column 2: Editorial Typography & Content */}
          <div
            className={cn(
              tokens.layout["hero-col-content"],
              "order-1 lg:order-2 flex flex-col items-start",
            )}
          >
            <div className={tokens.overrides["hero-eyebrow"]}>
              <span
                aria-hidden="true"
                className={tokens.overrides["hero-eyebrow-line"]}
              />
              <Trans
                en="CORE_IDENTIFIER"
                km={TRANSLATIONS.km.hero.eyebrow}
              />
            </div>

            <h1
              id={headingId("hero")}
              className={cn("mt-3", tokens.overrides["hero-headline"])}
            >
              Chea Rotha
            </h1>

            <div className={tokens.overrides["hero-title-badge"]}>
              <span
                aria-hidden="true"
                className={tokens.overrides["hero-title-dot"]}
              />
              <h2>
                <Trans
                  en="Data Scientist & Machine Learning Engineer"
                  km={TRANSLATIONS.km.hero.terminal.statusValue}
                />
              </h2>
            </div>

            <Text
              variant="body-md"
              className={cn(
                tokens.overrides["hero-subhead"],
                "mt-4 max-w-2xl text-pretty",
              )}
            >
              <Trans
                en={hero.subhead}
                km={TRANSLATIONS.km.hero.subhead}
              />
            </Text>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Button variant="primary" size="large" asChild>
                <Link href={hero.secondary.href} variant="unstyled">
                  <Trans
                    en="Initialize Projects"
                    km={TRANSLATIONS.km.hero.secondary}
                  />
                </Link>
              </Button>
              <Button variant="secondary" size="large" asChild>
                <Link href={hero.primary.href} variant="unstyled">
                  <Trans
                    en="Establish Uplink"
                    km={TRANSLATIONS.km.hero.primary}
                  />
                </Link>
              </Button>
            </div>

            <div className="flex flex-col gap-2 mt-6">
              <p className="flex items-center gap-2">
                <Icon icon={LocationIcon} />
                <Text as="span" variant="body-sm">
                  <Trans
                    en={hero.location}
                    km={TRANSLATIONS.km.hero.location}
                  />
                </Text>
              </p>
              <p className="flex items-center gap-2 ml-1">
                <span className="relative flex size-2 shrink-0">
                  {site.availability.available ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        tokens.overrides["availability-dot"],
                        "absolute inset-0 opacity-75 motion-safe:animate-ping",
                      )}
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className={cn(
                      site.availability.available
                        ? tokens.overrides["availability-dot"]
                        : tokens.overrides["availability-dot-muted"],
                      "relative",
                    )}
                  />
                </span>
                <Text as="span" variant="body-sm">
                  <Trans
                    en={site.availability.label}
                    km={TRANSLATIONS.km.hero.availability}
                  />
                </Text>
              </p>
            </div>

            {socials.length > 0 ? (
              <div className="mt-4">
                <SocialList items={socials} />
              </div>
            ) : null}
          </div>
        </div>
      </Container>

      <TrustBar />
    </Section>
  );
}
