import Image from "next/image";

import { AboutVibeSketch } from "@/components/primitives/about-vibe-sketch";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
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
        lead
          ? tokens.overrides["tokyo-about-lead"]
          : tokens.overrides["tokyo-about-body"],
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

const pad = (n: number) => String(n).padStart(2, "0");

// Tokyo-editorial About: a flat portrait card captioned like the project
// cards (caps name on a bottom gradient, rust accent bar), a larger lead line,
// a numbered "quick facts" grid across the band (01–06, echoing the hero
// pager), and a closing line that hands off to the contact banner.
export async function About() {
  const { about } = await getSiteData();
  const km = TRANSLATIONS.km.about;

  const kmParagraphs = [
    km.paragraph1,
    km.paragraph2,
    km.paragraph3,
    km.paragraph4,
  ].filter((paragraph): paragraph is string => Boolean(paragraph));
  const [leadEn, ...bodyEn] = about.paragraphs;
  const [leadKm, ...bodyKm] = kmParagraphs;

  return (
    <Section id="about" surface="night" labelledBy={headingId("about")}>
      <Container>
        {/* about.header ships no subhead — reading one is a compile error. */}
        <BandHeader
          variant="tokyo"
          id={about.header.id}
          eyebrow={<Trans en={about.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={about.header.heading} km={km.heading} />}
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12 lg:gap-16">
          {/* Left column: the portrait card, sized to sit beside the bio. */}
          <div className="md:col-span-5 lg:col-span-4">
            <figure className={tokens.overrides["tokyo-about-portrait"]}>
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
                placeholder={about.photo.src.blurDataURL ? "blur" : "empty"}
                className={tokens.overrides["tokyo-about-portrait-image"]}
              />
              <span
                aria-hidden="true"
                className={tokens.overrides["tokyo-about-portrait-scrim"]}
              />
              <figcaption
                className={tokens.overrides["tokyo-about-portrait-caption"]}
              >
                <span className={tokens.overrides["tokyo-about-portrait-name"]}>
                  <Trans en="Chea Rotha" km="ជា រដ្ឋា" />
                </span>
                <span className={tokens.overrides["tokyo-about-portrait-meta"]}>
                  <Trans en="Phnom Penh · ITC" km="រាជធានីភ្នំពេញ · ITC" />
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right column: lead line, then the bio. */}
          <div
            className={cn(
              tokens.overrides["tokyo-about-copy"],
              "flex flex-col gap-5 md:col-span-7 lg:col-span-8",
            )}
          >
            <div className="lang-en flex flex-col gap-5">
              {leadEn ? <RichParagraph segments={leadEn} lead /> : null}
              {bodyEn.map((segments) => (
                <RichParagraph
                  key={paragraphKey(segments)}
                  segments={segments}
                />
              ))}
            </div>
            <div className="lang-km flex flex-col gap-5">
              {leadKm ? (
                <Text
                  variant="body-md"
                  className={cn(
                    tokens.overrides["tokyo-about-lead"],
                    "text-pretty",
                  )}
                >
                  {leadKm}
                </Text>
              ) : null}
              {bodyKm.map((paragraph) => (
                <Text
                  key={paragraph}
                  variant="body-md"
                  className={cn(
                    tokens.overrides["tokyo-about-body"],
                    "text-pretty",
                  )}
                >
                  {paragraph}
                </Text>
              ))}
            </div>
          </div>
        </div>

        {/* Quick facts: a 3-up grid under both columns keeps the band short. */}
        <aside
          aria-labelledby="about-facts-title"
          className={cn(tokens.overrides["tokyo-about-facts"], "mt-12")}
        >
          <p
            id="about-facts-title"
            className={tokens.overrides["tokyo-about-facts-title"]}
          >
            <Trans
              en={about.quickBitsLead.replace(/:$/, "")}
              km={km.quickBitsLead.replace(/៖$/, "")}
            />
          </p>
          <ol
            role="list"
            className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {about.quickBits.map((bit, index) => (
              <li key={bit} className={tokens.overrides["tokyo-about-fact"]}>
                <span
                  aria-hidden="true"
                  className={tokens.overrides["tokyo-about-fact-num"]}
                >
                  {pad(index + 1)}
                </span>
                <span className={tokens.overrides["tokyo-about-fact-text"]}>
                  <Trans en={bit} km={km.quickBits[index] ?? bit} />
                </span>
              </li>
            ))}
          </ol>
        </aside>

        <div className={cn(tokens.overrides["tokyo-about-closing"], "mt-8")}>
          <p className={tokens.overrides["tokyo-about-closing-text"]}>
            <Trans en={about.closing} km={km.closing} />
          </p>
          <a
            href="#contact"
            className={cn(
              tokens.overrides["tokyo-more-link"],
              tokens.overrides["focus-ring-inline"],
            )}
          >
            <Trans en="Let's talk" km={TRANSLATIONS.km.nav.cta} />
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <AboutVibeSketch />
      </Container>
    </Section>
  );
}
