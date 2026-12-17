import { CareerRoadmapMap } from "@/components/islands/career-roadmap-map";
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
      surface="night"
      labelledBy={headingId("experience")}
    >
      <Container>
        <BandHeader
          variant="tokyo"
          id="experience"
          eyebrow={<Trans en={experience.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={experience.header.heading} km={km.heading} />}
          subhead={
            experience.header.subhead ? (
              <Trans en={experience.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        <div className="mt-10 sm:mt-12">
          <CareerRoadmapMap />
        </div>
      </Container>
    </Section>
  );
}
