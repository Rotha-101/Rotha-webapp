import Image from "next/image";

import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS, type Translations } from "@/content/translations";
import type { Href } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type HubStatKey = keyof Translations["hubs"]["stats"];

// Labels and text values are translation keys, so every stat renders in both
// languages from src/content/translations.ts; numbers render as they are.
type HeroStat = {
  readonly label: HubStatKey;
  readonly value: number | HubStatKey;
};

const EN = TRANSLATIONS.en.hubs;
const KM = TRANSLATIONS.km.hubs;

type TokyoPageHeroProps = {
  /** Short caps label above the title, e.g. "Articles". */
  readonly eyebrow: string;
  readonly eyebrowKm?: string;
  /** The page's only h1. */
  readonly title: string;
  readonly titleKm?: string;
  readonly summary: string;
  readonly summaryKm?: string;
  readonly stats?: readonly HeroStat[];
  readonly backdrop: { readonly src: string; readonly alt: string };
  /** Optional teaser for the hub's top item, bottom right. */
  readonly featured?: { readonly title: string; readonly href: Href };
};

// Hub-page hero in the home page's full-viewport (100svh) Tokyo language:
// photo + the home hero's scrim, a rust-ruled eyebrow, a giant Oswald caps
// title, one summary line, hairline-separated stats, and a featured teaser.
// The site header overlays it (`.tokyo-page-hero` is in the header's
// "has a photo hero" list), so the content pads by the header's 4rem.
export function TokyoPageHero({
  eyebrow,
  eyebrowKm,
  title,
  titleKm,
  summary,
  summaryKm,
  stats = [],
  backdrop,
  featured,
}: TokyoPageHeroProps) {
  return (
    <section
      aria-labelledby="page-hero-title"
      className={tokens.overrides["tokyo-page-hero"]}
    >
      {/* unoptimized: the backdrops are remote placeholders already sized
          for 1920px by their CDN query string. */}
      <Image
        src={backdrop.src}
        alt={backdrop.alt}
        fill
        priority
        sizes="100vw"
        unoptimized
        className={tokens.overrides["tokyo-page-hero-image"]}
      />
      <span
        aria-hidden="true"
        className={tokens.overrides["tokyo-hero-scrim"]}
      />

      <Container className={tokens.overrides["tokyo-page-hero-content"]}>
        <p className={tokens.overrides["tokyo-hero-eyebrow"]}>
          <Trans en={eyebrow} km={eyebrowKm || eyebrow} />
        </p>
        <h1
          id="page-hero-title"
          className={tokens.overrides["tokyo-page-hero-title"]}
        >
          <Trans en={title} km={titleKm || title} />
        </h1>
        <p className={tokens.overrides["tokyo-page-hero-summary"]}>
          <Trans en={summary} km={summaryKm || summary} />
        </p>

        <div className={tokens.overrides["tokyo-page-hero-foot"]}>
          {stats.length > 0 ? (
            <dl className={tokens.overrides["tokyo-page-hero-stats"]}>
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={tokens.overrides["tokyo-page-hero-stat"]}
                >
                  <dt>
                    <Trans
                      en={EN.stats[stat.label]}
                      km={KM.stats[stat.label]}
                    />
                  </dt>
                  <dd>
                    {typeof stat.value === "number" ? (
                      stat.value
                    ) : (
                      <Trans
                        en={EN.stats[stat.value]}
                        km={KM.stats[stat.value]}
                      />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {featured ? (
            <Link
              href={featured.href}
              variant="unstyled"
              className={cn(
                tokens.overrides["tokyo-page-hero-featured"],
                tokens.overrides["focus-ring"],
              )}
            >
              <span
                className={tokens.overrides["tokyo-page-hero-featured-label"]}
              >
                <Trans en={EN.featured} km={KM.featured} />
              </span>
              <span
                className={tokens.overrides["tokyo-page-hero-featured-title"]}
              >
                {featured.title}
              </span>
              <span
                aria-hidden="true"
                className={tokens.overrides["tokyo-cta-card-arrow"]}
              >
                →
              </span>
            </Link>
          ) : null}
        </div>

        <div aria-hidden="true" className={tokens.overrides["tokyo-rule"]}>
          <span className={tokens.overrides["tokyo-rule-accent"]} />
        </div>
      </Container>
    </section>
  );
}
