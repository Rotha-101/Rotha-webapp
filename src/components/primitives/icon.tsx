import type { ComponentType } from "react";
import {
  CpuIcon,
  DatabaseIcon,
  GraphIcon,
  PencilIcon,
  SunIcon,
  ZapIcon,
  type Icon as PrimerIcon,
} from "@primer/octicons-react";

import type { CapabilityIconName } from "@/content/types";

export type IconGlyph = PrimerIcon | ComponentType<{ className?: string }>;

export type IconProps = {
  icon: IconGlyph;
  // sm is the 16px inline/button size, md the 24px card-header size. No className
  // prop on purpose: if callers could pass classes the page would grow another
  // icon size. Colour still follows the text via currentColor.
  size?: "sm" | "md";
};

const SIZE = { sm: "size-4", md: "size-6" } as const;

export function Icon({ icon: Glyph, size = "sm" }: IconProps) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center">
      <Glyph className={SIZE[size]} />
    </span>
  );
}

// Content files store icon names as plain strings and never import component
// code. This map is the one place a stored string becomes a component.
export const CAPABILITY_ICONS = {
  battery: ZapIcon,
  brain: CpuIcon,
  chart: GraphIcon,
  database: DatabaseIcon,
  sun: SunIcon,
  "pen-tool": PencilIcon,
} as const satisfies Record<CapabilityIconName, PrimerIcon>;
