import { ArrowLeftIcon } from "@primer/octicons-react";
import Image from "next/image";
import NextLink from "next/link";

import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type JapanDetailHeroProps = {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  metaLine: string;
  backdropSrc: string;
  backdropAlt: string;
};

export function JapanDetailHero({
  backHref,
  backLabel,
  eyebrow,
  title,
  summary,
  metaLine,
  backdropSrc,
  backdropAlt,
}: JapanDetailHeroProps) {
  return (
    <header className={tokens.overrides["japan-detail-hero"]}>
      <Image
        src={backdropSrc}
        alt={backdropAlt}
        fill
        priority
        sizes="100vw"
        unoptimized
        className={tokens.overrides["japan-stage-bg"]}
      />

      <div aria-hidden="true" className={tokens.overrides["japan-stage-scrim"]} />
      <div aria-hidden="true" className={tokens.overrides["japan-sun-disc-sm"]} />

      <Container className="relative z-20 flex flex-1 flex-col justify-between py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4">
          <NextLink
            href={backHref}
            className={tokens.overrides["japan-top-link"]}
          >
            <span className="inline-flex items-center gap-2">
              <Icon icon={ArrowLeftIcon} />
              {backLabel}
            </span>
          </NextLink>

          <span className={tokens.overrides["japan-top-link"]}>{eyebrow}</span>
        </div>

        <div className="my-auto py-6 pl-8 sm:pl-14 max-w-3xl flex flex-col gap-4">
          <h1 className={tokens.overrides["japan-title"]}>{title}</h1>

          <div className="flex items-start gap-4 pt-1">
            <span
              aria-hidden="true"
              className={cn(tokens.overrides["japan-accent-rule"], "mt-3")}
            />
            <p className={tokens.overrides["japan-body"]}>{summary}</p>
          </div>

          <div className="pt-1">
            <span className={tokens.overrides["japan-body-muted"]}>
              <span className={tokens.overrides["japan-cta-underline"]}>
                {metaLine}
              </span>
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
}
