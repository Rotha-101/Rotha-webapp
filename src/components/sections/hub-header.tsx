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

  return (
    <header className={cn("flex flex-col gap-4 max-w-4xl", className)}>
      <div className="flex flex-wrap items-center gap-3">
        {isSketch ? (
          <span className={tokens.overrides["hub-sketch-kicker"]}>{eyebrow}</span>
        ) : (
          <Badge>{eyebrow}</Badge>
        )}
        {eyebrowNote ? (
          <span className={tokens.overrides["card-meta"]}>{eyebrowNote}</span>
        ) : null}
      </div>

      {isSketch ? (
        <h1 className={cn("text-balance", tokens.overrides["sketch-section-eyebrow"])}>
          {title}
        </h1>
      ) : (
        <Text as="h1" variant="display-md" className="text-balance">
          {title}
        </Text>
      )}

      <Text
        variant="body-md"
        tone="muted"
        className="max-w-3xl text-pretty"
      >
        {description}
      </Text>

      {stats && stats.length > 0 ? (
        <dl className="flex flex-wrap items-center gap-3 pt-1">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={
                isSketch
                  ? tokens.overrides["hub-sketch-stat"]
                  : "flex items-baseline gap-2"
              }
            >
              <dt className={tokens.overrides["card-meta"]}>{stat.label}</dt>
              <dd className={tokens.overrides["count-strong"]}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </header>
  );
}
