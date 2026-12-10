import Image from "next/image";
import { LocationIcon } from "@primer/octicons-react";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { Badge } from "@/components/primitives/badge";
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
        <div className={cn(tokens.layout["hero-grid"], "items-center")}>
          {/* Column 1: Editorial Typography & Intro */}
          <div
            className={cn(
              tokens.layout["hero-col-content"],
              "flex flex-col items-start",
            )}
          >
            <Badge variant="default">
              <Trans en={hero.eyebrow} km={TRANSLATIONS.km.hero.eyebrow} />
            </Badge>

            <h1
              id={headingId("hero")}
              className={cn("mt-4", tokens.overrides["hero-headline"])}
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
                "mt-5 max-w-xl text-pretty",
              )}
            >
              <Trans
                en={hero.subhead}
                km={TRANSLATIONS.km.hero.subhead}
              />
            </Text>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button variant="primary" size="large" asChild>
                <Link href={hero.primary.href} variant="unstyled">
                  <Trans
                    en={hero.primary.label}
                    km={TRANSLATIONS.km.hero.primary}
                  />
                </Link>
              </Button>
              <Button variant="secondary" size="large" asChild>
                <Link href={hero.secondary.href} variant="unstyled">
                  <Trans
                    en={hero.secondary.label}
                    km={TRANSLATIONS.km.hero.secondary}
                  />
                </Link>
              </Button>
            </div>

            <div className="mt-7 flex flex-col gap-2">
              <p className="flex items-center gap-2">
                <Icon icon={LocationIcon} />
                <Text as="span" variant="body-sm" tone="muted">
                  <Trans
                    en={hero.location}
                    km={TRANSLATIONS.km.hero.location}
                  />
                </Text>
              </p>
              <p className="ml-0.5 flex items-center gap-2">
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
                <Text as="span" variant="body-sm" tone="muted">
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

          {/* Column 2: Framed Portrait Box */}
          <div
            className={cn(
              tokens.layout["hero-col-mockup"],
              "flex items-center justify-center lg:justify-end",
            )}
          >
            <figure
              className={cn(
                "w-full max-w-sm",
                tokens.overrides["photo-frame-card"],
              )}
            >
              <div className="relative aspect-4/5 w-full overflow-hidden">
                <Image
                  src={hero.portrait.src}
                  alt={hero.portrait.alt || "Chea Rotha"}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 384px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className={tokens.overrides["photo-frame-caption"]}>
                <span>
                  <Trans
                    en="Applied Math & Statistics · ITC"
                    km="គណិតវិទ្យាអនុវត្ត និងស្ថិតិ · ITC"
                  />
                </span>
                <Badge variant="success">2025</Badge>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>

      <TrustBar />
    </Section>
  );
}
