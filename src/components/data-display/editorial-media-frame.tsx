import Image from "next/image";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

type EditorialMediaFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  variant?: "flush" | "flush-featured" | "hero";
  sketch?: boolean;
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
  sketch = false,
  priority = false,
  caption,
  unoptimized = false,
  className,
}: EditorialMediaFrameProps) {
  if (variant === "hero") {
    return (
      <figure
        className={cn(
          sketch
            ? tokens.overrides["editorial-sketch-hero-frame"]
            : tokens.overrides["photo-frame-card"],
          className,
        )}
      >
        <div
          className={
            sketch
              ? tokens.overrides["article-sketch-media-frame"]
              : tokens.overrides["project-media-flush"]
          }
        >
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
        </div>
        {caption ? (
          <figcaption
            className={
              sketch
                ? tokens.overrides["editorial-sketch-hero-caption"]
                : tokens.overrides["photo-frame-caption"]
            }
          >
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
