import type { ComponentType, SVGProps } from "react";

import { BrandGitHub } from "@/components/icons/brand/github";
import { BrandLinkedIn } from "@/components/icons/brand/linkedin";
import { BrandThreads } from "@/components/icons/brand/threads";
import { BrandX } from "@/components/icons/brand/x";
import type { BrandIconName } from "@/content/types";

export const BRAND_GLYPHS: Record<
  BrandIconName,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  github: BrandGitHub,
  linkedin: BrandLinkedIn,
  threads: BrandThreads,
  x: BrandX,
};

export { BrandGitHub, BrandLinkedIn, BrandThreads, BrandX };
