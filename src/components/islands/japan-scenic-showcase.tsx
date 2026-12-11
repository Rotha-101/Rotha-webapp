"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { Container } from "@/components/primitives/container";
import { JapanVerticalQuote } from "@/components/primitives/japan-vertical-quote";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { getAdjacentTabs } from "@/lib/tab-navigation";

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
  brandMark: string;
  ariaLabel: string;
  topLinks: readonly JapanStageTopLink[];
  slides: readonly JapanShowcaseSlide[];
  quoteLines?: readonly [string, string];
  quoteTranslation?: string;
};

export function JapanScenicShowcase({
  brandMark,
  ariaLabel,
  topLinks,
  slides,
  quoteLines,
  quoteTranslation,
}: JapanScenicShowcaseProps) {
  const pathname = usePathname();
  const { prev: prevTab, next: nextTab } = getAdjacentTabs(pathname);
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) return null;

  const currentIndex = activeIndex % slides.length;
  const active = slides[currentIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  return (
    <section
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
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

      <NextLink
        href={prevTab.href}
        aria-label={`Back to ${prevTab.label}`}
        title={`Back to ${prevTab.label}`}
        className={cn(
          tokens.overrides["japan-edge-prev"],
          tokens.overrides["japan-chevron-btn"],
          "hidden sm:inline-flex",
        )}
      >
        &lt;&lt;
      </NextLink>

      <NextLink
        href={nextTab.href}
        aria-label={`Next to ${nextTab.label}`}
        title={`Next to ${nextTab.label}`}
        className={cn(
          tokens.overrides["japan-edge-next"],
          tokens.overrides["japan-chevron-btn"],
          "hidden sm:inline-flex",
        )}
      >
        &gt;&gt;
      </NextLink>

      <Container className="relative z-20 flex flex-1 flex-col justify-between py-6 sm:py-9">
        {/* Stage Micro-Header */}
        <div className="flex items-center justify-between gap-6">
          <span className={tokens.overrides["japan-wordmark"]}>{brandMark}</span>

          {topLinks.length > 0 ? (
            <nav aria-label="Quick archive links" className="hidden sm:flex items-center gap-7">
              {topLinks.map((link) => (
                <NextLink
                  key={link.href + link.label}
                  href={link.href}
                  className={tokens.overrides["japan-top-link"]}
                >
                  {link.label}
                </NextLink>
              ))}
            </nav>
          ) : null}
        </div>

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

        {/* Bottom Panoramic Switcher */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous showcase item"
            className={tokens.overrides["japan-chevron-btn"]}
          >
            &lt;&lt;
          </button>

          <nav
            aria-label="Featured items selector"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <span key={slide.id} className="inline-flex items-center gap-4 sm:gap-6">
                  {idx > 0 ? (
                    <span
                      aria-hidden="true"
                      className={tokens.overrides["japan-nav-sep"]}
                    >
                      {"//"}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={
                      isActive
                        ? tokens.overrides["japan-nav-active"]
                        : tokens.overrides["japan-nav-link"]
                    }
                  >
                    {slide.shortLabel}
                  </button>
                </span>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next showcase item"
            className={tokens.overrides["japan-chevron-btn"]}
          >
            &gt;&gt;
          </button>
        </div>
      </Container>
    </section>
  );
}
