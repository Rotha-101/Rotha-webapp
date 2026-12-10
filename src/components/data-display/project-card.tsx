import Image from "next/image";
import { ArrowUpRightIcon } from "@primer/octicons-react";

import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Card } from "@/components/primitives/card";
import { Icon } from "@/components/primitives/icon";
import { Link } from "@/components/primitives/link";
import { Text } from "@/components/primitives/text";
import type { Project } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
  sizes: string;
  featured?: boolean;
  className?: string;
};

import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";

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
            <div className="flex items-center gap-2">
              <span className={tokens.overrides["project-featured-badge"]}>
                <span className={tokens.overrides["availability-dot"]} />
                <Trans en="Featured Project" km="គម្រោងលេចធ្លោ" />
              </span>
            </div>
          )}

          <Text as="h3" variant="title-lg">
            <Trans en={project.name} km={projectKm?.name ?? project.name} />
          </Text>
          <Text variant="body-md" className="text-pretty">
            <Trans
              en={project.description}
              km={projectKm?.description ?? project.description}
            />
          </Text>
          <p className={tokens.overrides["card-meta"]}>
            <Trans en={project.role} km={projectKm?.role ?? project.role} />
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <ul role="list" className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item}>
                <Badge>{item}</Badge>
              </li>
            ))}
          </ul>

          <Button
            variant="secondary"
            asChild
            className="mt-auto self-start"
          >
            <Link href={project.href} variant="unstyled" className="inline-flex items-center gap-2">
              <Trans
                en={project.linkLabel}
                km={TRANSLATIONS.km.work.viewProject}
              />
              <Icon icon={ArrowUpRightIcon} />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
