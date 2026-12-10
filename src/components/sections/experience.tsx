import { ExperienceCard } from "@/components/data-display/experience-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";
import { getSiteData } from "@/lib/cms/public";

export async function Experience() {
  const { experience } = await getSiteData();
  const km = TRANSLATIONS.km.experience;

  return (
    <Section
      id="experience"
      surface="soft"
      labelledBy={headingId("experience")}
    >
      <Container>
        <BandHeader
          id="experience"
          eyebrow={<Trans en={experience.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={experience.header.heading} km={km.heading} />}
          subhead={
            experience.header.subhead ? (
              <Trans en={experience.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        <ul
          role="list"
          className={cn(tokens.layout["feature-grid-2"], "mt-10 sm:mt-12")}
        >
          {experience.roles.map((role) => (
            <ExperienceCard key={role.id} role={role} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
