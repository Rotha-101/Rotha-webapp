import type { ReactNode } from "react";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export type BrowserFrameProps = {
  domain?: string;
  className?: string;
  children: ReactNode;
};

export function BrowserFrame({
  className,
  children,
}: BrowserFrameProps) {
  return (
    <div className={cn(tokens.overrides["project-media-frame"], className)}>
      {children}
    </div>
  );
}
