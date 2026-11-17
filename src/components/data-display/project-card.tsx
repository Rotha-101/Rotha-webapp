import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";

import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { Project } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  sizes: string;
  featured?: boolean;
  className?: string;
};

export function ProjectCard({
  project,
  sizes,
  featured = false,
  className,
}: ProjectCardProps) {
  const pName = project.name.toLowerCase();
  const pDomain = project.domain.toLowerCase();
  const projectKm =
    TRANSLATIONS.km.work.projects[project.id] ??
    (pDomain.includes("schneitec") || pName.includes("bess")
      ? TRANSLATIONS.km.work.projects["bess-ops"]
      : pDomain.includes("capred") || pName.includes("women")
        ? TRANSLATIONS.km.work.projects.wice
        : TRANSLATIONS.km.work.projects["pv-thesis"]);

  return (
    <Card
      surface="outlined"
      className={cn(
        "group flex h-full flex-col gap-6",
        featured && "lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center",
        className,
      )}
    >
      <div
        className={cn(
          tokens.overrides["project-media-frame"],
          featured && "lg:col-span-7",
        )}
      >
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          sizes={sizes}
          placeholder="blur"
          className={tokens.overrides["project-media-image"]}
        />
      </div>

      <div
        className={cn(
          "flex flex-col gap-4",
          featured && "lg:col-span-5 lg:flex lg:h-full lg:flex-col lg:justify-between lg:py-2",
        )}
      >
        <div className="flex flex-col gap-3">
          {featured && (
            <div className="flex flex-wrap items-center gap-2">
              <span className={tokens.overrides["project-featured-badge"]}>
                <span className={tokens.overrides["availability-dot"]} />
                <Trans en="Flagship BESS Platform" km="ប្រព័ន្ធ BESS គំរូ" />
              </span>
              <span className={tokens.overrides["badge-code"]}>
                <Trans en="2,160+ MWh Fleet" km="បណ្តាញ ២,១៦០+ MWh" />
              </span>
              <span className={tokens.overrides["badge-code"]}>
                <Trans en="EDC 99.8% SLA" km="កិច្ចសន្យា EDC ៩៩.៨%" />
              </span>
            </div>
          )}

          <Text as="h3" variant="title-lg">
            <Trans en={project.name} km={projectKm?.name ?? project.name} />
          </Text>
          <p className={tokens.overrides["card-meta"]}>
            <Trans en={project.role} km={projectKm?.role ?? project.role} />
          </p>

          {featured && (
            <div className={tokens.overrides["project-metric-grid"]}>
              <div className={tokens.overrides["project-metric-box"]}>
                <span className={tokens.overrides["project-metric-value"]}>2,160+ MWh</span>
                <span className={tokens.overrides["project-metric-label"]}>
                  <Trans en="Fleet Governance" km="ការគ្រប់គ្រងថាមពល" />
                </span>
              </div>
              <div className={tokens.overrides["project-metric-box"]}>
                <span className={tokens.overrides["project-metric-value"]}>Delta = 0</span>
                <span className={tokens.overrides["project-metric-label"]}>
                  <Trans en="Zero Dispatch Error" km="ការបញ្ជូនគ្មានកំហុស" />
                </span>
              </div>
              <div className={tokens.overrides["project-metric-box"]}>
                <span className={tokens.overrides["project-metric-value"]}>6 Nodes</span>
                <span className={tokens.overrides["project-metric-label"]}>
                  <Trans en="Substations" km="អនុស្ថានីយ" />
                </span>
              </div>
              <div className={tokens.overrides["project-metric-box"]}>
                <span className={tokens.overrides["project-metric-value"]}>80% Faster</span>
                <span className={tokens.overrides["project-metric-label"]}>
                  <Trans en="Handovers" km="ការផ្លាស់វេន" />
                </span>
              </div>
            </div>
          )}

          <Text variant="body-md" className="text-pretty">
            <Trans
              en={project.description}
              km={projectKm?.description ?? project.description}
            />
          </Text>
        </div>

        <div className="flex flex-col gap-4">
          <ul role="list" className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item}>
                <span className={tokens.overrides["badge-code"]}>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 mt-auto">
            <Button
              variant="secondary"
              asChild
              className="self-start"
            >
              <Link href={project.href} variant="unstyled" className="inline-flex items-center gap-2">
                <Trans
                  en={project.linkLabel}
                  km={TRANSLATIONS.km.work.viewProject}
                />
                <Icon icon={ArrowUpRight} />
              </Link>
            </Button>

            {featured && (
              <Button
                variant="secondary"
                asChild
                className="self-start"
              >
                <Link href="#experience" variant="unstyled" className="inline-flex items-center gap-2">
                  <Trans
                    en="Executive PPT Deck (10 Slides)"
                    km="ស្លាយបទបង្ហាញប្រតិបត្តិ (១០ ប្រធានបទ)"
                  />
                  <Icon icon={Layers} />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
