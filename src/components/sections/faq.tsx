import { FaqItem } from "@/components/data-display/faq-item";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

export async function Faq() {
  const { faq } = await getSiteData();
  const km = TRANSLATIONS.km.faq;

  return (
    <Section id="faq" surface="soft" labelledBy={headingId("faq")}>
      <Container>
        <BandHeader
          id="faq"
          eyebrow={<Trans en={faq.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={faq.header.heading} km={km.heading} />}
          subhead={
            faq.header.subhead ? (
              <Trans en={faq.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />
        {/* max-w-3xl: at full container width the chevron sits far from its
            question and answers run past a comfortable line length.
            hairline-top closes the ruled list — each row below brings its own
            bottom line. */}
        <ul
          role="list"
          className={cn(
            "mt-10 sm:mt-12 max-w-3xl",
            tokens.overrides["hairline-top"],
          )}
        >
          {faq.items.map((item) => (
            <li key={item.id}>
              <FaqItem item={item} groupName={faq.groupName} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
