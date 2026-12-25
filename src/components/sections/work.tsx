import { ProjectCard } from "@/components/data-display/project-card";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const TWO_UP_SIZES = "(min-width: 768px) 50vw, 100vw";

export async function Work() {
  const { work } = await getSiteData();
  const km = TRANSLATIONS.km.work;

  const flagship = work.projects.find((project) => project.featured);
  // Keep the CMS invariant: exactly one project must still be marked featured.
  if (!flagship) {
    throw new Error("work: work.projects has no entry with featured: true");
  }

  return (
    <Section id="work" surface="canvas" labelledBy={headingId("work")}>
      <Container>
        <BandHeader
          id="work"
          eyebrow={<Trans en={work.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={work.header.heading} km={km.heading} />}
          subhead={
            work.header.subhead ? (
              <Trans en={work.header.subhead} km={km.subhead} />
            ) : undefined
          }
        />

        <ul
          role="list"
          className={cn(tokens.layout["feature-grid-2"], "mt-10 sm:mt-12")}
        >
          {work.projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} sizes={TWO_UP_SIZES} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
