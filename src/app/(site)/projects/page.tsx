import type { Metadata } from "next";

import { ProjectCard } from "@/components/data-display/project-card";
import {
  JapanScenicShowcase,
  type JapanShowcaseSlide,
} from "@/components/islands/japan-scenic-showcase";
import { Container } from "@/components/primitives/container";
import { HubHeader } from "@/components/sections/hub-header";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Chea Rotha",
  description:
    "Intelligent Energy Management Systems, hybrid time-series forecasting pipelines, econometric modeling, and production software engineered by Chea Rotha.",
};

const TWO_UP_SIZES = "(min-width: 768px) 50vw, 100vw";

export default async function ProjectsHubPage() {
  const { work } = await getSiteData();
  const ordered = [...work.projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );
  const backdrop = JAPAN_TAB_BACKDROPS.projects;

  const showcaseSlides: JapanShowcaseSlide[] = ordered
    .slice(0, 4)
    .map((proj, idx) => ({
      id: proj.id,
      shortLabel: proj.name.split(" ").slice(0, 2).join(" ") || `Project ${idx + 1}`,
      title: proj.name,
      summary: proj.description,
      sectionHeading: `Engineering Scope · ${proj.domain || "Applied Systems"}`,
      sectionBody: proj.role,
      footerLead: `${proj.stack.slice(0, 4).join(" · ")} — `,
      footerHighlight: `${proj.linkLabel} →`,
      ctaHref: proj.href,
      backdropSrc: backdrop.src,
      backdropAlt: backdrop.alt,
    }));

  return (
    <div className={tokens.overrides["band-canvas"]}>
      {showcaseSlides.length > 0 ? (
        <JapanScenicShowcase
          brandMark="projects."
          ariaLabel="Selected engineering projects showcase"
          topLinks={[
            { label: "All Systems", href: "#directory" },
            { label: "Research", href: "/research" },
            { label: "Articles", href: "/articles" },
          ]}
          slides={showcaseSlides}
        />
      ) : null}

      <section id="directory" className="scroll-mt-16">
        <Container className="py-12 sm:py-16 flex flex-col gap-10">
          <HubHeader
            variant="sketch"
            eyebrow="Projects"
            eyebrowNote="Applied Systems & Production Engineering"
            title={work.header.heading}
            description={
              work.header.subhead ||
              "Selected engineering case studies spanning energy storage telemetry, forecasting models, and analytics platforms."
            }
            stats={[
              { label: "Shipped projects", value: work.projects.length },
              { label: "Layout", value: "Case Studies" },
            ]}
          />

          <ul role="list" className={tokens.layout["feature-grid-2"]}>
            {ordered.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} sizes={TWO_UP_SIZES} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
