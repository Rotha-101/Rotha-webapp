import { ArrowLeftIcon } from "@primer/octicons-react";
import Image from "next/image";
import NextLink from "next/link";

import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS, type Translations } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type TokyoDetailHeroProps = {
  backHref: string;
  /** Which "Back to …" label, rendered in both languages. */
  back: keyof Translations["hubs"]["back"];
  eyebrow: string;
  title: string;
  summary: string;
  metaLine: string;
  backdropSrc: string;
  backdropAlt: string;
};

// Detail-page hero (article, tutorial, course, news, research) in the home
// page's full-viewport (100svh) Tokyo language: photo + scrim, a caps back link
// and eyebrow on one hairline row, an Oswald caps title, the summary beside a
// rust rule, and a muted meta line. Same props as the Japan hero it replaced.
export function TokyoDetailHero({
  backHref,
  back,
  eyebrow,
  title,
  summary,
  metaLine,
  backdropSrc,
  backdropAlt,
}: TokyoDetailHeroProps) {
  return (
    <header className={tokens.overrides["tokyo-detail-hero"]}>
      <Image
        src={backdropSrc}
        alt={backdropAlt}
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

      <Container className={tokens.overrides["tokyo-detail-hero-content"]}>
        <div className={tokens.overrides["tokyo-detail-hero-top"]}>
          <NextLink
            href={backHref}
            className={cn(
              tokens.overrides["tokyo-detail-hero-back"],
              tokens.overrides["focus-ring-inline"],
            )}
          >
            <Icon icon={ArrowLeftIcon} />
            <Trans
              en={TRANSLATIONS.en.hubs.back[back]}
              km={TRANSLATIONS.km.hubs.back[back]}
            />
          </NextLink>
          <span className={tokens.overrides["tokyo-detail-hero-eyebrow"]}>
            {eyebrow}
          </span>
        </div>

        <div className={tokens.overrides["tokyo-detail-hero-main"]}>
          <h1 className={tokens.overrides["tokyo-detail-hero-title"]}>
            {title}
          </h1>
          <p className={tokens.overrides["tokyo-detail-hero-summary"]}>
            {summary}
          </p>
          <p className={tokens.overrides["tokyo-detail-hero-meta"]}>
            {metaLine}
          </p>
        </div>
      </Container>
    </header>
  );
}
