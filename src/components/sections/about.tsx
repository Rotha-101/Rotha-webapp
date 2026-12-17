import Image from "next/image";

import { AboutVibeSketch } from "@/components/primitives/about-vibe-sketch";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { SamuraiJapanQuote } from "@/components/primitives/samurai-japan-quote";
import { Section } from "@/components/primitives/section";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { RichParagraph as ParagraphSegments } from "@/content/types";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const paragraphKey = (segments: ParagraphSegments) =>
  segments
    .map((segment) => (typeof segment === "string" ? segment : segment.text))
    .join("");

// The type is imported under an alias because this file declares a component
// with the same RichParagraph name.
function RichParagraph({
  segments,
  lead = false,
}: {
  readonly segments: ParagraphSegments;
  readonly lead?: boolean;
}) {
  return (
    <Text
      variant="body-md"
      className={cn(
        lead ? tokens.overrides["about-lead"] : tokens.overrides["about-body"],
        "text-pretty",
      )}
    >
      {segments.map((segment) =>
        // Strings go back bare — React only warns about missing keys on elements.
        typeof segment === "string" ? (
          segment
        ) : (
          <Link key={segment.href} href={segment.href} variant="inline">
            {segment.text}
          </Link>
        ),
      )}
    </Text>
  );
}

export async function About() {
  const { about } = await getSiteData();
  const km = TRANSLATIONS.km.about;

  const kmParagraphs = [km.paragraph1, km.paragraph2, km.paragraph3, km.paragraph4].filter(
    (paragraph): paragraph is string => Boolean(paragraph),
  );

  return (
    <Section id="about" surface="canvas" labelledBy={headingId("about")}>
      <Container>
        {/* about.header ships no subhead — reading one is a compile error. */}
        <BandHeader
          id={about.header.id}
          eyebrow={<Trans en={about.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={about.header.heading} km={km.heading} />}
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Sticky from md up: the portrait stays in view beside the longer bio. */}
          <div className="md:sticky md:top-24 md:col-span-4">
            <figure className={tokens.overrides["about-portrait"]}>
              {/* No fill prop: fill throws away the image's own width/height,
                  leaving only the CSS aspect box to reserve space. With a plain
                  static import both reserve it, so the layout cannot shift even
                  if one breaks. */}
              <div className={tokens.overrides["about-portrait-photo"]}>
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  placeholder="blur"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <figcaption className={tokens.overrides["about-portrait-caption"]}>
                <span className={tokens.overrides["about-portrait-name"]}>
                  <Trans
                    en="Chea Rotha · Phnom Penh · ITC"
                    km="ជា រដ្ឋា · រាជធានីភ្នំពេញ · ITC"
                  />
                </span>
                {/* 誠 (makoto) = sincerity, a bushidō virtue. Decorative seal. */}
                <span aria-hidden="true" lang="ja" className={tokens.overrides["about-hanko-seal"]}>
                  誠
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="flex min-w-0 flex-col gap-10 md:col-span-8">
            <div className="lang-en flex max-w-prose flex-col gap-4">
              {about.paragraphs.map((segments, idx) => (
                <RichParagraph
                  key={paragraphKey(segments)}
                  segments={segments}
                  lead={idx === 0}
                />
              ))}
            </div>

            <div className="lang-km flex max-w-prose flex-col gap-4">
              {kmParagraphs.map((paragraph, idx) => (
                <Text
                  key={paragraph}
                  variant="body-md"
                  className={cn(
                    idx === 0 ? tokens.overrides["about-lead"] : tokens.overrides["about-body"],
                    "text-pretty",
                  )}
                >
                  {paragraph}
                </Text>
              ))}
            </div>

            <Text variant="body-md" className={cn("lang-en max-w-prose text-pretty", tokens.overrides["about-body"])}>
              {about.closing}
            </Text>
            <Text variant="body-md" className={cn("lang-km max-w-prose text-pretty", tokens.overrides["about-body"])}>
              {km.closing}
            </Text>
          </div>
        </div>

        <SamuraiJapanQuote layout="banner" />

        <AboutVibeSketch />
      </Container>
    </Section>
  );
}
