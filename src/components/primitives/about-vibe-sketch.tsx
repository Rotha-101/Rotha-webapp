import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { CanopyGroup } from "@/components/primitives/vibe-sketch-parts";
import { VibeCanopyRowsA } from "@/components/primitives/vibe-sketch-rows-a";
import { VibeCanopyRowsB } from "@/components/primitives/vibe-sketch-rows-b";
import * as tokens from "@/design/tokens";

/**
 * The 64 hand-drawn Math / ML / Quantum / BESS diagrams as one moving strip,
 * in the same marquee idiom as the Tech Stack's "IDE & Editors" rows.
 *
 * The diagrams were drawn at fixed coordinates on a 2400-wide canvas (six rows,
 * irregularly spaced). Each one is defined once, with an id, in a hidden <defs>;
 * the strip then places every diagram with a nested-viewBox crop of a <use>,
 * packed left to right with one constant gap — so spacing is even regardless
 * of the original layout. CSS custom properties inherit into <use> shadow
 * trees, so the meme-* colour classes still resolve per theme.
 *
 * Pure CSS motion (no JS): pauses on hover; under reduced motion the strip
 * stops and becomes horizontally scrollable instead.
 */

/** Top of each of the six original rows (label top − 7). */
const ROW_TOPS = [76, 268, 454, 646, 830, 998] as const;
/** Crop height: tallest diagram (Radial Flux Core, 159) plus breathing room. */
const CELL_H = 168;
/** The one gap between every pair of diagrams, in canvas units. */
const GAP = 96;

/**
 * [x, width, row] of each diagram's drawn extent, in source order, measured
 * with getBBox() in Chromium. #28 (Polar Diffraction Burst) uses its frame:
 * its rays overshoot the bbox but are clipped. Re-measure after editing the
 * vibe-sketch-rows-* files, or a diagram will be cropped.
 */
const BOXES: readonly (readonly [number, number, number])[] = [
  [137, 102, 0],
  [272, 165, 0],
  [478, 112, 0],
  [642, 162, 0],
  [845, 172, 0],
  [1074, 105, 0],
  [1233, 121, 0],
  [1402, 192, 0],
  [1643, 95, 0],
  [1788, 184, 0],
  [2030, 212, 0],
  [84, 100, 1],
  [214, 128, 1],
  [386, 180, 1],
  [600, 108, 1],
  [754, 192, 1],
  [988, 132, 1],
  [1190, 93, 1],
  [1350, 215, 1],
  [1624, 136, 1],
  [1838, 156, 1],
  [2055, 195, 1],
  [88, 140, 2],
  [282, 68, 2],
  [410, 132, 2],
  [592, 132, 2],
  [776, 137, 2],
  [976, 184, 2],
  [1210, 218, 2],
  [1484, 164, 2],
  [1716, 214, 2],
  [1990, 114, 2],
  [2142, 172, 2],
  [99, 78, 3],
  [222, 186, 3],
  [448, 126, 3],
  [619, 144, 3],
  [800, 144, 3],
  [996, 142, 3],
  [1192, 150, 3],
  [1415, 122, 3],
  [1606, 194, 3],
  [1882, 92, 3],
  [2105, 114, 3],
  [80, 117, 4],
  [236, 165, 4],
  [442, 132, 4],
  [632, 172, 4],
  [852, 188, 4],
  [1094, 160, 4],
  [1308, 205, 4],
  [1573, 111, 4],
  [1736, 208, 4],
  [2040, 192, 4],
  [112, 140, 5],
  [292, 188, 5],
  [542, 215, 5],
  [812, 132, 5],
  [1014, 190, 5],
  [1293, 92, 5],
  [1443, 164, 5],
  [1661, 137, 5],
  [1860, 104, 5],
  [2016, 126, 5],
];

const childrenOf = (node: ReactNode): ReactNode[] =>
  isValidElement(node)
    ? Children.toArray(
        (node as ReactElement<{ children?: ReactNode }>).props.children,
      )
    : [];

// The row components return one fragment of 31 / 33 diagrams; they are plain
// hook-free functions, so calling them directly to split the fragment is safe.
const DIAGRAMS = [
  ...childrenOf(VibeCanopyRowsA()),
  ...childrenOf(VibeCanopyRowsB()),
];

const CELLS = BOXES.reduce<{ x: number; w: number; top: number; at: number }[]>(
  (cells, [x, w, row]) => {
    const prev = cells.at(-1);
    const at = prev ? prev.at + prev.w + GAP : GAP / 2;
    cells.push({ x, w, top: ROW_TOPS[row] ?? 0, at });
    return cells;
  },
  [],
);
const last = CELLS.at(-1);
const STRIP_W = last ? last.at + last.w + GAP / 2 : 0;

function Strip() {
  return (
    <svg
      viewBox={`0 0 ${STRIP_W} ${CELL_H}`}
      className={tokens.overrides["vibe-marquee-strip"]}
      style={{ aspectRatio: `${STRIP_W} / ${CELL_H}` }}
      aria-hidden="true"
      focusable="false"
    >
      {CELLS.map((cell, i) => (
        <svg
          key={i}
          x={cell.at}
          y={0}
          width={cell.w}
          height={CELL_H}
          viewBox={`${cell.x} ${cell.top} ${cell.w} ${CELL_H}`}
        >
          <use href={`#vibe-d-${i}`} />
        </svg>
      ))}
    </svg>
  );
}

export function AboutVibeSketch() {
  return (
    <figure
      className={tokens.overrides["vibe-marquee"]}
      aria-label="64 hand-drawn Data Science, Machine Learning, Quantum Physics, Time-Series and BESS diagrams"
    >
      {/* Source artwork: <defs> content only renders through <use>; the svg is
          0×0 but not display:none, so its gradients stay resolvable. */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        className={tokens.overrides["vibe-marquee-source"]}
      >
        <defs>
          <radialGradient id="grad-sphere-sky" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="45%" className="meme-stop-cyan" />
            <stop offset="100%" className="meme-stop-blue" />
          </radialGradient>
          <radialGradient id="grad-sphere-teal" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="50%" className="meme-stop-emerald" />
            <stop offset="100%" className="meme-stop-cyan" />
          </radialGradient>
          <radialGradient id="grad-sphere-coral" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-amber" />
            <stop offset="55%" className="meme-stop-coral" />
            <stop offset="100%" className="meme-stop-magenta" />
          </radialGradient>
          <radialGradient id="grad-sphere-gold" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="55%" className="meme-stop-amber" />
            <stop offset="100%" className="meme-stop-coral" />
          </radialGradient>
          <radialGradient id="grad-sphere-violet" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="48%" className="meme-stop-violet" />
            <stop offset="100%" className="meme-stop-blue" />
          </radialGradient>

          <linearGradient
            id="grad-spec-horiz"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" className="meme-stop-blue" />
            <stop offset="25%" className="meme-stop-cyan" />
            <stop offset="50%" className="meme-stop-emerald" />
            <stop offset="75%" className="meme-stop-amber" />
            <stop offset="100%" className="meme-stop-magenta" />
          </linearGradient>
          <linearGradient id="grad-spec-vert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" className="meme-stop-blue" />
            <stop offset="30%" className="meme-stop-cyan" />
            <stop offset="52%" className="meme-stop-amber" />
            <stop offset="76%" className="meme-stop-coral" />
            <stop offset="100%" className="meme-stop-violet" />
          </linearGradient>
          <radialGradient id="grad-starburst" cx="50%" cy="50%" r="55%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="28%" className="meme-stop-amber" />
            <stop offset="60%" className="meme-stop-magenta" />
            <stop offset="100%" className="meme-stop-violet" />
          </radialGradient>
        </defs>
        <defs>
          <CanopyGroup>
            {DIAGRAMS.map((diagram, i) => (
              <g key={i} id={`vibe-d-${i}`} className="meme-ink">
                {diagram}
              </g>
            ))}
          </CanopyGroup>
        </defs>
      </svg>

      <div className={tokens.overrides["vibe-marquee-viewport"]}>
        <div className={tokens.overrides["vibe-marquee-track"]}>
          <Strip />
          {/* The duplicate makes the -50% loop seamless. */}
          <div className={tokens.overrides["vibe-marquee-clone"]}>
            <Strip />
          </div>
        </div>
      </div>
    </figure>
  );
}
