import { MapPin } from "lucide-react";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandX } from "@/components/icons/brand/x";
import { Avatar } from "@/components/primitives/avatar";
import { Badge } from "@/components/primitives/badge";
import { headingId } from "@/components/primitives/band-header";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { SocialList } from "@/components/primitives/social-list";
import { TerminalFrame } from "@/components/primitives/terminal-frame";
import { Text } from "@/components/primitives/text";
import { TrustBar } from "@/components/sections/trust-bar";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { TerminalLine } from "@/content/types";

// Content stores each social icon as a plain string; this map is the only
// place that string becomes a component, which keeps src/content/ free of
// component imports. Brand-prefixed because lucide-react already exports X
// for the close glyph.
const GLYPHS = {
  github: BrandGitHub,
  x: BrandX,
} as const;

// The one band that does not use BandHeader: it owns the page's single <h1>.
export async function Hero() {
  const { hero, site } = await getSiteData();
  const socials = site.social.map((social) => ({
    label: social.label,
    href: social.href,
    Glyph: GLYPHS[social.icon],
  }));

  const kmTerminalLines: readonly TerminalLine[] = hero.terminal.lines.map((line) => {
    if (line.text.includes("Electrical & Energy Engineer")) {
      return { ...line, text: TRANSLATIONS.km.hero.terminal.statusValue };
    }
    if (line.text.includes("Phnom Penh")) {
      return { ...line, text: TRANSLATIONS.km.hero.terminal.locationValue };
    }
    if (line.text.includes("open to select opportunities")) {
      return { ...line, text: TRANSLATIONS.km.hero.terminal.opportunitiesValue };
    }
    return line;
  });

  return (
    <Section id="hero" surface="canvas" labelledBy={headingId("hero")}>
      <Container>
        <div className={tokens.layout["hero-grid"]}>
          <div
            className={cn(
              tokens.layout["hero-col-content"],
              "flex flex-col items-start gap-6",
            )}
          >
            <div className="flex items-center gap-3">
              <Avatar source={hero.portrait} loading="eager" sizes="36px" />
              <Badge>
                <Trans
                  en={hero.eyebrow}
                  km={TRANSLATIONS.km.hero.eyebrow}
                />
              </Badge>
            </div>

            <Text
              as="h1"
              id={headingId("hero")}
              variant="display-xl"
              className="text-balance"
            >
              <span className="block">
                <Trans
                  en={hero.headlineLead}
                  km={TRANSLATIONS.km.hero.headlineLead}
                />{" "}
                <span
                  aria-hidden="true"
                  className="group inline-block wave-origin motion-safe:animate-wave"
                >
                  {/* Two spans, not one: an element cannot replay an animation
                      it has already run, so the page-load wave rides the outer
                      span and the hover wave the inner one. The hover trigger
                      is the outer box, which stays still — if the swinging
                      element were its own trigger, the emoji would lean out
                      from under the cursor mid-wave and stutter. */}
                  <span className="inline-block wave-origin group-hover:motion-safe:animate-wave">
                    {hero.wave}
                  </span>
                </span>
              </span>
              <span className="block">
                <Trans
                  en={hero.headlineClaim}
                  km={TRANSLATIONS.km.hero.headlineClaim}
                />
              </span>
            </Text>

            <Text
              variant="body-md"
              className={cn(
                tokens.overrides["hero-subhead"],
                "max-w-xl text-pretty",
              )}
            >
              <Trans
                en={hero.subhead}
                km={TRANSLATIONS.km.hero.subhead}
              />
            </Text>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" asChild>
                <Link href={hero.primary.href} variant="unstyled">
                  <Trans
                    en={hero.primary.label}
                    km={TRANSLATIONS.km.hero.primary}
                  />
                </Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href={hero.secondary.href} variant="unstyled">
                  <Trans
                    en={hero.secondary.label}
                    km={TRANSLATIONS.km.hero.secondary}
                  />
                </Link>
              </Button>
            </div>

            <div className="flex flex-col gap-2">
              <p className="flex items-center gap-2">
                <Icon icon={MapPin} />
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

            {/* No social links in the profile → no empty icon row. */}
            {socials.length > 0 ? <SocialList items={socials} /> : null}
          </div>

          <div
            className={cn(tokens.layout["hero-col-mockup"], "lg:self-center")}
          >
            {/* Real text, not a screenshot: search engines and screen readers
                get the pitch. */}
            <div className="lang-en">
              <TerminalFrame
                title={hero.terminal.title}
                lines={hero.terminal.lines}
              />
            </div>
            <div className="lang-km">
              <TerminalFrame
                title={TRANSLATIONS.km.hero.terminal.title}
                lines={kmTerminalLines}
              />
            </div>
          </div>
        </div>
      </Container>

      <TrustBar />
    </Section>
  );
}
