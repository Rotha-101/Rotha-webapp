import type { ReactNode } from "react";

import { Badge } from "@/components/primitives/badge";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type HubStat = {
  readonly label: string;
  readonly value: string | number;
};

type HubHeaderProps = {
  eyebrow: ReactNode;
  eyebrowNote?: ReactNode;
  title: ReactNode;
  description: ReactNode;
  stats?: readonly HubStat[];
  variant?: "default" | "sketch";
  className?: string;
};

export function HubHeader({
  eyebrow,
  eyebrowNote,
  title,
  description,
  stats,
  variant = "default",
  className,
}: HubHeaderProps) {
  const isSketch = variant === "sketch";

  if (isSketch) {
    return (
      <header className={cn("flex flex-col items-start text-left max-w-4xl", className)}>
        <h1 className={cn("text-balance", tokens.overrides["sketch-section-eyebrow"])}>
          {eyebrow}
        </h1>

        <Text
          as="p"
          variant="title-md"
          className={cn("mt-2 text-balance", tokens.overrides["sketch-section-heading"])}
        >
          {title}
          {eyebrowNote ? (
            <span className={tokens.overrides["card-meta"]}>
              {" · "}
              {eyebrowNote}
            </span>
          ) : null}
        </Text>

        <Text
          variant="body-md"
          tone="muted"
          className="mt-2.5 max-w-2xl text-pretty"
        >
          {description}
        </Text>

        {stats && stats.length > 0 ? (
          <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3.5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={tokens.overrides["hub-sketch-stat"]}
              >
                <dd className={tokens.overrides["count-strong"]}>{stat.value}</dd>
                <dt className={tokens.overrides["card-meta"]}>{stat.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
      </header>
    );
  }

  return (
    <header className={cn("flex flex-col gap-4 max-w-4xl", className)}>
      <div className="flex flex-wrap items-center gap-2.5">
        <Badge>{eyebrow}</Badge>
        {eyebrowNote ? (
          <span className={tokens.overrides["card-meta"]}>{eyebrowNote}</span>
        ) : null}
      </div>

      <Text as="h1" variant="display-md" className="text-balance">
        {title}
      </Text>

      <Text
        variant="body-md"
        tone="muted"
        className="max-w-3xl text-pretty"
      >
        {description}
      </Text>

      {stats && stats.length > 0 ? (
        <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <dt className={tokens.overrides["card-meta"]}>{stat.label}</dt>
              <dd className={tokens.overrides["count-strong"]}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </header>
  );
}
