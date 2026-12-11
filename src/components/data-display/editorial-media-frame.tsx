import Image from "next/image";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type EditorialMediaFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  variant?: "flush" | "flush-featured" | "hero";
  priority?: boolean;
  caption?: string;
  unoptimized?: boolean;
  className?: string;
};

export function EditorialMediaFrame({
  src,
  alt,
  sizes,
  variant = "flush",
  priority = false,
  caption,
  unoptimized = false,
  className,
}: EditorialMediaFrameProps) {
  if (variant === "hero") {
    return (
      <figure className={cn(tokens.overrides["photo-frame-card"], className)}>
        <div className={tokens.overrides["project-media-flush"]}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            unoptimized={unoptimized}
            className={tokens.overrides["project-media-image"]}
          />
        </div>
        {caption ? (
          <figcaption className={tokens.overrides["photo-frame-caption"]}>
            <span>{caption}</span>
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <div
      className={cn(
        variant === "flush-featured"
          ? tokens.overrides["project-media-flush-featured"]
          : tokens.overrides["project-media-flush"],
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={unoptimized}
        className={tokens.overrides["project-media-image"]}
      />
    </div>
  );
}
