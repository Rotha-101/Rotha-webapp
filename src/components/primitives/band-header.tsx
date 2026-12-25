import type { ReactNode } from "react";

import { Text } from "@/components/primitives/text";
import type { SectionId } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// The <h2> id and the <section> aria-labelledby both come from this one
// function, so a heading and its section can never drift apart.
export const headingId = (id: SectionId): `${SectionId}-heading` =>
  `${id}-heading`;

export type BandHeaderProps = {
  id: SectionId;
  eyebrow: ReactNode;
  heading: ReactNode;
  subhead?: ReactNode;
  align?: "left" | "center";
  /** "tokyo": the home page's centered small subtitle over a condensed caps
      heading (reference "Visit Tokyo" layout). Always centered. */
  variant?: "sketch" | "tokyo";
  className?: string;
};

export function BandHeader({
  id,
  eyebrow,
  heading,
  subhead,
  align = "left",
  variant = "sketch",
  className,
}: BandHeaderProps) {
  if (variant === "tokyo") {
    return (
      <div className={cn(tokens.overrides["tokyo-band-header"], className)}>
        <span className={tokens.overrides["tokyo-band-eyebrow"]}>{eyebrow}</span>
        <h2 id={headingId(id)} className={tokens.overrides["tokyo-band-heading"]}>
          {heading}
        </h2>
        {subhead ? (
          <p className={tokens.overrides["tokyo-band-subhead"]}>{subhead}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className={tokens.overrides["sketch-section-eyebrow"]}>
        {eyebrow}
      </span>
      <Text
        as="h2"
        id={headingId(id)}
        variant="title-md"
        className={cn(
          "mt-2 text-balance",
          tokens.overrides["sketch-section-heading"],
        )}
      >
        {heading}
      </Text>
      {subhead ? (
        <Text
          variant="body-md"
          tone="muted"
          className={cn(
            "mt-2.5 max-w-2xl text-pretty leading-relaxed",
            align === "center" && "mx-auto",
          )}
        >
          {subhead}
        </Text>
      ) : null}
    </div>
  );
}
