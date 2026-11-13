import Image from "next/image";

import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

/** A contained preview of a media item. Decorative by default: the filename
 *  or the field label beside it already names the image.
 *
 *  unoptimized: admin grids show dozens of thumbnails at once. Through the
 *  optimizer each one is a sharp job competing with uploads for the same small
 *  libuv thread pool (and, on Vercel, a billed optimization); the originals
 *  are capped at 4 MB and fine for an internal screen. */
export function MediaThumb({
  url,
  width,
  height,
  alt = "",
  sizes = "160px",
  className,
}: {
  url: string;
  width: number;
  height: number;
  alt?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={url}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      unoptimized
      className={cn(tokens.overrides["thumb"], "aspect-square w-full p-2", className)}
    />
  );
}
