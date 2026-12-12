import Image from "next/image";
import { ArrowUpRightIcon } from "@primer/octicons-react";

import { Button } from "@/components/primitives/button";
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
    (pName.includes("ess") && pName.includes("visualization")
      ? TRANSLATIONS.km.work.projects["ess-data-visualization"]
      : pDomain.includes("schneitec") || pName.includes("bess")
        ? TRANSLATIONS.km.work.projects["bess-ops"]
        : pDomain.includes("capred") || pName.includes("women")
          ? TRANSLATIONS.km.work.projects.wice
          : TRANSLATIONS.km.work.projects["pv-thesis"]);

  return (
    <article
      className={cn(
        tokens.overrides["project-card-shell"],
        "flex h-full flex-col",
        featured && "lg:grid lg:grid-cols-12 lg:items-stretch",
        className,
      )}
    >
      <div
        className={cn(
          featured
            ? tokens.overrides["project-media-flush-featured"]
            : tokens.overrides["project-media-flush"],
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
          tokens.overrides["project-card-body"],
          featured && "lg:col-span-5",
        )}
      >
        <div className="flex flex-col gap-3">
          {featured ? (
            <div className="flex items-center">
              <span className={tokens.overrides["project-featured-badge"]}>
                <span className={tokens.overrides["availability-dot"]} />
                <Trans en="Featured Project" km="គម្រោងលេចធ្លោ" />
              </span>
            </div>
          ) : null}

          <Text as="h3" variant="title-lg">
            <Trans en={project.name} km={projectKm?.name ?? project.name} />
          </Text>

          <Text variant="body-md" tone="muted" className="text-pretty">
            <Trans
              en={project.description}
              km={projectKm?.description ?? project.description}
            />
          </Text>

          <p className={tokens.overrides["project-role-row"]}>
            <Trans en={project.role} km={projectKm?.role ?? project.role} />
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <ul role="list" className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item}>
                <span className={tokens.overrides["project-stack-chip"]}>
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className={tokens.overrides["project-footer-bar"]}>
            <span className={tokens.overrides["project-domain-label"]}>
              {project.domain}
            </span>

            <Button variant="secondary" size="small" asChild>
              <Link
                href={project.href}
                variant="unstyled"
                className="inline-flex items-center gap-1.5"
              >
                <Trans
                  en={project.linkLabel}
                  km={TRANSLATIONS.km.work.viewProject}
                />
                <Icon icon={ArrowUpRightIcon} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
