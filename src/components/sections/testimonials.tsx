import { TestimonialCard } from "@/components/data-display/testimonial-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

export async function Testimonials() {
  const { testimonials } = await getSiteData();
  const km = TRANSLATIONS.km.testimonials;

  return (
    <Section
      id="testimonials"
      surface="night-alt"
      labelledBy={headingId("testimonials")}
    >
      <Container>
        <BandHeader
          variant="tokyo"
          id="testimonials"
          eyebrow={<Trans en={testimonials.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={testimonials.header.heading} km={km.heading} />}
          subhead={
            testimonials.header.subhead ? (
              <Trans en={testimonials.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />
        {/* role="list" restores the semantics Tailwind's list-style reset costs
            Safari/VoiceOver; the eslint config allowlists exactly this. */}
        <ul
          role="list"
          className={cn(
            testimonials.items.length <= 2
              ? tokens.layout["feature-grid-2"]
              : tokens.layout["feature-grid-3"],
            "mt-12",
          )}
        >
          {testimonials.items.map((testimonial, index) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} index={index} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
