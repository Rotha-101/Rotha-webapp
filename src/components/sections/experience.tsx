import { ExperienceCard } from "@/components/data-display/experience-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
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

        {/* max-w-4xl inside the wider container: at full width bullet lines
            run near 150 characters. 896px minus the card padding lands them
            at a readable 65-80 characters per line. */}
        <ul role="list" className="mt-12 sm:mt-16 flex w-full flex-col gap-6 sm:gap-8">
          {experience.roles.map((role) => (
            <ExperienceCard key={role.id} role={role} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
