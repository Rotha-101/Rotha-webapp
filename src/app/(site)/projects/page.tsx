import type { Metadata } from "next";

import { ProjectCard } from "@/components/data-display/project-card";
import { Container } from "@/components/primitives/container";
import { TokyoPageHero } from "@/components/sections/tokyo-page-hero";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Chea Rotha",
  description:
    "Intelligent Energy Management Systems, hybrid time-series forecasting pipelines, econometric modeling, and production software engineered by Chea Rotha.",
};

const TWO_UP_SIZES = "(min-width: 768px) 50vw, 100vw";

export default async function ProjectsHubPage() {
  const { work, appearance: rawAppearance } = await getSiteData();
  const appearance = resolveAppearance(rawAppearance);
  const header = appearance.hubHeaders.projects;
  const backdrop = {
    src: appearance.pageBackdrops.projects,
    alt: JAPAN_TAB_BACKDROPS.projects.alt,
  };
  const ordered = [...work.projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );

  const technologies = new Set(work.projects.flatMap((p) => p.stack)).size;

  const top = ordered[0];
  const featured = top ? { title: top.name, href: top.href } : undefined;

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoPageHero
        eyebrow={header.eyebrow}
        eyebrowKm={header.eyebrowKm}
        title={header.title}
        titleKm={header.titleKm}
        summary={header.summary}
        summaryKm={header.summaryKm}
        stats={[
          { label: "shippedProjects", value: work.projects.length },
          { label: "technologies", value: technologies },
        ]}
        backdrop={backdrop}
        featured={featured}
      />

      <section id="directory" className="scroll-mt-16">
        <Container className="flex flex-col gap-10 py-12 sm:py-16">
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
