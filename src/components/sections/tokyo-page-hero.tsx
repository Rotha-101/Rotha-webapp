import Image from "next/image";

import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { Trans } from "@/components/primitives/trans";
import type { Href } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type HeroStat = {
  readonly label: string;
  readonly value: string | number;
};

type TokyoPageHeroProps = {
  /** Short caps label above the title, e.g. "Articles". */
  readonly eyebrow: string;
  /** The page's only h1. */
  readonly title: string;
  readonly summary: string;
  readonly stats?: readonly HeroStat[];
  readonly backdrop: { readonly src: string; readonly alt: string };
  /** Optional teaser for the hub's top item, bottom right. */
  readonly featured?: { readonly title: string; readonly href: Href };
};

// Hub-page hero in the home page's Tokyo language, about 70% of the viewport:
// photo + the home hero's scrim, a rust-ruled eyebrow, a giant Oswald caps
// title, one summary line, hairline-separated stats, and a featured teaser.
// The site header overlays it (`.tokyo-page-hero` is in the header's
// "has a photo hero" list), so the content pads by the header's 4rem.
export function TokyoPageHero({
  eyebrow,
  title,
  summary,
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
        <p className={tokens.overrides["tokyo-hero-eyebrow"]}>{eyebrow}</p>
        <h1
          id="page-hero-title"
          className={tokens.overrides["tokyo-page-hero-title"]}
        >
          {title}
        </h1>
        <p className={tokens.overrides["tokyo-page-hero-summary"]}>{summary}</p>

        <div className={tokens.overrides["tokyo-page-hero-foot"]}>
          {stats.length > 0 ? (
            <dl className={tokens.overrides["tokyo-page-hero-stats"]}>
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={tokens.overrides["tokyo-page-hero-stat"]}
                >
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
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
                <Trans en="Featured" km="ពិសេស" />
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
