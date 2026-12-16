import Image from "next/image";
import NextLink from "next/link";

import { JapanStageEdgeNav } from "@/components/islands/japan-stage-edge-nav";
import { Container } from "@/components/primitives/container";
import { JapanVerticalQuote } from "@/components/primitives/japan-vertical-quote";
import * as tokens from "@/design/tokens";

export type JapanShowcaseSlide = {
  readonly id: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly sectionHeading: string;
  readonly sectionBody: string;
  readonly footerLead: string;
  readonly footerHighlight: string;
  readonly ctaHref: string;
  readonly backdropSrc: string;
  readonly backdropAlt: string;
};

export type JapanStageTopLink = {
  readonly label: string;
  readonly href: string;
};

type JapanScenicShowcaseProps = {
  brandMark?: string;
  ariaLabel: string;
  topLinks?: readonly JapanStageTopLink[];
  slides: readonly JapanShowcaseSlide[];
  quoteLines?: readonly [string, string];
  quoteTranslation?: string;
};

export function JapanScenicShowcase({
  ariaLabel,
  slides,
  quoteLines,
  quoteTranslation,
}: JapanScenicShowcaseProps) {
  if (slides.length === 0) return null;

  const active = slides[0];

  return (
    <section
      aria-label={ariaLabel}
      className={tokens.overrides["japan-stage"]}
    >
      <Image
        src={active.backdropSrc}
        alt={active.backdropAlt}
        fill
        priority
        sizes="100vw"
        unoptimized
        className={tokens.overrides["japan-stage-bg"]}
      />

      <div aria-hidden="true" className={tokens.overrides["japan-stage-scrim"]} />
      <JapanVerticalQuote lines={quoteLines} translation={quoteTranslation} />
      <JapanStageEdgeNav />

      <Container className="relative z-20 flex flex-1 flex-col justify-center py-10 sm:py-14">
        {/* Left Editorial Stack Over Open Sky */}
        <div className="my-auto py-8 pl-2 sm:pl-10 lg:pl-8 max-w-2xl flex flex-col gap-5">
          <h1 className={tokens.overrides["japan-title"]}>{active.title}</h1>

          <p className={tokens.overrides["japan-body"]}>{active.summary}</p>

          <div className="flex items-center gap-4 pt-1">
            <span
              aria-hidden="true"
              className={tokens.overrides["japan-accent-rule"]}
            />
            <h2 className={tokens.overrides["japan-subhead"]}>
              {active.sectionHeading}
            </h2>
          </div>

          <p className={tokens.overrides["japan-body-muted"]}>
            {active.sectionBody}
          </p>

          <div className="pt-2">
            <NextLink
              href={active.ctaHref}
              className={tokens.overrides["japan-cta-link"]}
            >
              <span>{active.footerLead} </span>
              <span className={tokens.overrides["japan-cta-underline"]}>
                {active.footerHighlight}
              </span>
            </NextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
