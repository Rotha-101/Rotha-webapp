import { MapPin, ShieldCheck, Zap } from "lucide-react";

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
import { Text } from "@/components/primitives/text";
import { TrustBar } from "@/components/sections/trust-bar";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";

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

  return (
    <Section id="hero" surface="canvas" labelledBy={headingId("hero")}>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Column: Authoritative Editorial Statement */}
          <div className="flex flex-col items-start gap-7 lg:col-span-7">
            {/* Eyebrow & Author identity */}
            <div className="flex items-center gap-3">
              <Avatar source={hero.portrait} loading="eager" sizes="36px" />
              <Badge>
                <Trans
                  en={hero.eyebrow}
                  km={TRANSLATIONS.km.hero.eyebrow}
                />
              </Badge>
            </div>

            {/* Authoritative Editorial Display Headline */}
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
                />
              </span>
              <span className="block mt-2 opacity-90">
                <Trans
                  en={hero.headlineClaim}
                  km={TRANSLATIONS.km.hero.headlineClaim}
                />
              </span>
            </Text>

            {/* Precision Engineering Subhead */}
            <Text
              variant="body-md"
              className={cn(
                tokens.overrides["hero-subhead"],
                "max-w-3xl text-pretty",
              )}
            >
              <Trans
                en={hero.subhead}
                km={TRANSLATIONS.km.hero.subhead}
              />
            </Text>

            {/* Action CTAs */}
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

            {/* Live Engineering Telemetry & Operational Status Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <p className="flex items-center gap-2">
                <Icon icon={MapPin} />
                <Text as="span" variant="body-sm">
                  <Trans
                    en={hero.location}
                    km={TRANSLATIONS.km.hero.location}
                  />
                </Text>
              </p>

              <p className="flex items-center gap-2">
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

              <span className={tokens.overrides["badge-success"]}>
                <Zap className="size-3 mr-1" />
                2,160+ MWh Fleet Governance
              </span>

              <span className={tokens.overrides["badge-info"]}>
                <ShieldCheck className="size-3 mr-1" />
                EDC 99.8% SLA
              </span>
            </div>

            {/* Social Links */}
            {socials.length > 0 ? <SocialList items={socials} /> : null}
          </div>

          {/* Right Column: Reference-Inspired 2x2 Architectural KPI Grid */}
          <div className="flex flex-col gap-4 lg:col-span-5 w-full">
            <div className="flex items-center justify-between">
              <span className={tokens.overrides["kpi-label"]}>
                <Trans en="Operational Telemetry & Scale" km="ទិន្នន័យប្រតិបត្តិការ & ទំហំប្រព័ន្ធ" />
              </span>
              <span className={tokens.overrides["badge-code"]}>
                <Trans en="Real-Time SCADA" km="SCADA ជាក់ស្តែង" />
              </span>
            </div>

            <div className={tokens.overrides["kpi-crosshair-grid"]}>
              <div className={tokens.overrides["kpi-crosshair-cell"]}>
                <div>
                  <span className={tokens.overrides["kpi-label"]}>
                    <Trans en="Fleet Governance" km="ការគ្រប់គ្រងថាមពល" />
                  </span>
                  <p className={tokens.overrides["kpi-num"]}>2,160+</p>
                </div>
                <p className={tokens.overrides["kpi-desc"]}>
                  <Trans en="MWh National utility-scale battery storage" km="MWh បណ្តាញស្តុកថាមពលជាតិ" />
                </p>
              </div>

              <div className={tokens.overrides["kpi-crosshair-cell"]}>
                <div>
                  <span className={tokens.overrides["kpi-label"]}>
                    <Trans en="EDC SLA Standard" km="ស្តង់ដារកិច្ចសន្យា EDC" />
                  </span>
                  <p className={tokens.overrides["kpi-num"]}>99.8%</p>
                </div>
                <p className={tokens.overrides["kpi-desc"]}>
                  <Trans en="Contractual grid availability benchmark" km="ភាពទំនុកចិត្តនៃការផ្គត់ផ្គង់បណ្តាញ" />
                </p>
              </div>

              <div className={tokens.overrides["kpi-crosshair-cell"]}>
                <div>
                  <span className={tokens.overrides["kpi-label"]}>
                    <Trans en="Dispatch Math" km="សមីការបញ្ជូនថាមពល" />
                  </span>
                  <p className={tokens.overrides["kpi-num"]}>Delta = 0</p>
                </div>
                <p className={tokens.overrides["kpi-desc"]}>
                  <Trans en="Automated zero-deviation power balance" km="តុល្យភាពថាមពលគ្មានកំហុសលម្អៀង" />
                </p>
              </div>

              <div className={tokens.overrides["kpi-crosshair-cell"]}>
                <div>
                  <span className={tokens.overrides["kpi-label"]}>
                    <Trans en="Substations" km="អនុស្ថានីយ" />
                  </span>
                  <p className={tokens.overrides["kpi-num"]}>6 Nodes</p>
                </div>
                <p className={tokens.overrides["kpi-desc"]}>
                  <Trans en="High-voltage national grid connection points" km="ចំណុចតភ្ជាប់បណ្តាញតង់ស្យុងខ្ពស់" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <TrustBar />
    </Section>
  );
}
