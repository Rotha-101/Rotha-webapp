import Image from "next/image";

import { RailControls } from "@/components/islands/rail-controls";
import { BandHeader, headingId } from "@/components/primitives/band-header";
import { Container } from "@/components/primitives/container";
import { Link } from "@/components/primitives/link";
import { Section } from "@/components/primitives/section";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import * as tokens from "@/design/tokens";
import { getSiteData } from "@/lib/cms/public";
import { cn } from "@/lib/cn";

const RAIL_ID = "work-rail";

// The reference's "Popular tours" row: portrait photo cards with a centered
// caps title over a bottom gradient, four in view on desktop, in a native
// scroll-snap rail driven by two thin line-arrows. Featured project first.
export async function FeaturedProjects() {
  const { work } = await getSiteData();
  const km = TRANSLATIONS.km.work;
  const projects = [...work.projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );

  return (
    <Section id="work" surface="night" labelledBy={headingId("work")}>
      <Container>
        <BandHeader
          variant="tokyo"
          id="work"
          eyebrow={<Trans en={work.header.eyebrow} km={km.eyebrow} />}
          heading={<Trans en={work.header.heading} km={km.heading} />}
        />

        {/* role="list": preflight strips the markers and Safari/VoiceOver
            then drops list semantics. tabIndex makes the scroller reachable
            by keyboard (axe: scrollable-region-focusable). */}
        <ul
          id={RAIL_ID}
          role="list"
          tabIndex={0}
          aria-label="Projects"
          className={cn(tokens.overrides["tokyo-rail"], tokens.overrides["focus-ring"])}
        >
          {projects.map((project) => {
            const name = km.projects[project.id]?.name ?? project.name;
            return (
              <li key={project.id} className={tokens.overrides["tokyo-rail-item"]}>
                <Link
                  href={project.href}
                  variant="unstyled"
                  className={tokens.overrides["tokyo-card"]}
                >
                  <Image
                    src={project.screenshot.src}
                    alt={project.screenshot.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 75vw"
                    className={tokens.overrides["tokyo-card-image"]}
                  />
                  <span aria-hidden="true" className={tokens.overrides["tokyo-card-scrim"]} />
                  <span className={tokens.overrides["tokyo-card-body"]}>
                    <span className={tokens.overrides["tokyo-card-title"]}>
                      <Trans en={project.name} km={name} />
                    </span>
                    <span className={tokens.overrides["tokyo-card-caption"]}>
                      {project.domain}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={tokens.overrides["tokyo-rail-footer"]}>
          <RailControls
            railId={RAIL_ID}
            prevLabel="Scroll to previous projects"
            nextLabel="Scroll to next projects"
          />
          <Link
            href="/projects"
            variant="unstyled"
            className={tokens.overrides["tokyo-view-all"]}
          >
            <Trans en="View all projects" km="មើលគម្រោងទាំងអស់" />
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
