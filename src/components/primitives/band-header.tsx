import type { ReactNode } from "react";

import { Badge } from "@/components/primitives/badge";
import { Text } from "@/components/primitives/text";
import type { SectionId } from "@/content/types";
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
  className?: string;
};

export function BandHeader({
  id,
  eyebrow,
  heading,
  subhead,
  align = "left",
  className,
}: BandHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Badge>{eyebrow}</Badge>
      <Text
        as="h2"
        id={headingId(id)}
        variant="display-md"
        className="mt-3 text-balance"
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
