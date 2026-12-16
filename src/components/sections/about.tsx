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
        lead ? tokens.overrides["about-sketch-lead"] : tokens.overrides["about-sketch-body"],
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

  return (
    <Section id="about" surface="canvas" labelledBy={headingId("about")}>
      <Container>
        {/* about.header ships no subhead — reading one is a compile error. */}
        <BandHeader
          id={about.header.id}
          eyebrow={<Trans en={about.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={about.header.heading} km={km.heading} />}
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            {/* No fill prop: fill throws away the image's own width/height,
                leaving only the CSS aspect box to reserve space. With a plain
                static import both reserve it, so the layout cannot shift even
                if one breaks. */}
            <figure className={tokens.overrides["about-sketch-photo"]}>
              <div className={tokens.overrides["about-sketch-photo-inner"]}>
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  sizes="(min-width: 768px) 45vw, 100vw"
                  placeholder="blur"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className={tokens.overrides["about-sketch-caption"]}>
                <span className={tokens.overrides["about-sketch-hand"]}>
                  <Trans
                    en="Chea Rotha · Phnom Penh"
                    km="ជា រដ្ឋា · រាជធានីភ្នំពេញ"
                  />
                </span>
                <span className={tokens.overrides["about-sketch-badge"]}>
                  ITC
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col gap-8 md:col-span-7 lg:flex-row lg:items-stretch lg:justify-between lg:gap-5">
            <div className={cn(tokens.overrides["about-sketch-bio"], "flex min-w-0 max-w-prose flex-1 flex-col gap-3")}>
              <div className="lang-en flex flex-col gap-3">
              {about.paragraphs.map((segments, idx) => (
                <RichParagraph
                  key={paragraphKey(segments)}
                  segments={segments}
                  lead={idx === 0}
                />
              ))}

              <div className={tokens.overrides["about-sketch-quickbits"]}>
                {/* as="p" matters: title-sm renders a heading by default, and a
                    lead-in must not join the page's heading outline. */}
                <Text
                  as="p"
                  variant="title-sm"
                  className={tokens.overrides["about-sketch-quickbits-title"]}
                >
                  {about.quickBitsLead}
                </Text>

                <ul
                  role="list"
                  className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2"
                >
                  {about.quickBits.map((bit) => (
                    <li key={bit} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className={tokens.overrides["about-sketch-dot"]}
                      />
                      <Text as="span" variant="body-md" className={tokens.overrides["about-sketch-bit-text"]}>
                        {bit}
                      </Text>
                    </li>
                  ))}
                </ul>
              </div>

              <Text variant="body-md" className={cn(tokens.overrides["about-sketch-body"], "text-pretty")}>
                {about.closing}
              </Text>
            </div>

            <div className="lang-km flex flex-col gap-3">
              <Text variant="body-md" className={cn(tokens.overrides["about-sketch-lead"], "text-pretty")}>
                {km.paragraph1}
              </Text>
              <Text variant="body-md" className={cn(tokens.overrides["about-sketch-body"], "text-pretty")}>
                {km.paragraph2}
              </Text>
              <Text variant="body-md" className={cn(tokens.overrides["about-sketch-body"], "text-pretty")}>
                {km.paragraph3}
              </Text>
              {km.paragraph4 ? (
                <Text variant="body-md" className={cn(tokens.overrides["about-sketch-body"], "text-pretty")}>
                  {km.paragraph4}
                </Text>
              ) : null}

              <div className={tokens.overrides["about-sketch-quickbits"]}>
                <Text
                  as="p"
                  variant="title-sm"
                  className={tokens.overrides["about-sketch-quickbits-title"]}
                >
                  {km.quickBitsLead}
                </Text>

                <ul
                  role="list"
                  className="grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2"
                >
                  {km.quickBits.map((bit) => (
                    <li key={bit} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className={tokens.overrides["about-sketch-dot"]}
                      />
                      <Text as="span" variant="body-md" className={tokens.overrides["about-sketch-bit-text"]}>
                        {bit}
                      </Text>
                    </li>
                  ))}
                </ul>
              </div>

              <Text variant="body-md" className={cn(tokens.overrides["about-sketch-body"], "text-pretty")}>
                {km.closing}
              </Text>
            </div>
            </div>

            <SamuraiJapanQuote />
          </div>
        </div>

        <AboutVibeSketch />
      </Container>
    </Section>
  );
}
