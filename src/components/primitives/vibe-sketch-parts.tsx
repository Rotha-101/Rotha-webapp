import type { ReactNode } from "react";

type Tone = "sky" | "teal" | "coral" | "gold" | "violet";

const FILL_CLASS: Record<Tone, string> = {
  sky: "url(#grad-sphere-sky)",
  teal: "url(#grad-sphere-teal)",
  coral: "url(#grad-sphere-coral)",
  gold: "url(#grad-sphere-gold)",
  violet: "url(#grad-sphere-violet)",
};

const GATE_FILL: Record<Tone, string> = {
  sky: "meme-fill-wash-sky",
  teal: "meme-fill-wash-teal",
  coral: "meme-fill-coral",
  gold: "meme-fill-wash-gold",
  violet: "meme-fill-violet",
};

const TONE_RING: readonly Tone[] = ["sky", "coral", "gold", "teal", "violet"];

function DiagramLabel({
  x,
  y,
  label,
  sub,
}: {
  x: number;
  y: number;
  label?: string;
  sub?: string;
}) {
  if (!label && !sub) return null;
  return (
    <g textAnchor="middle">
      {label ? (
        <text
          x={x}
          y={y}
          fontSize="13"
          fontWeight="700"
          fill="currentColor"
          className="meme-ink"
        >
          {label}
        </text>
      ) : null}
      {sub ? (
        <text
          x={x}
          y={y + 14}
          fontSize="10.5"
          fontWeight="500"
          fill="currentColor"
          className="meme-muted"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

/** 3D spherical/hexagonal molecular cluster with bond mesh */
export function CrystalSphere({
  cx,
  cy,
  r,
  rings = 2,
  atomR = 6,
  tone = "mixed",
  label,
  sub,
  labelPos = "top",
}: {
  cx: number;
  cy: number;
  r: number;
  rings?: 1 | 2 | 3;
  atomR?: number;
  tone?: "mixed" | Tone;
  label?: string;
  sub?: string;
  labelPos?: "top" | "bottom";
}) {
  const nodes: Array<{ x: number; y: number; tone: Tone }> = [
    { x: cx, y: cy, tone: tone === "mixed" ? "coral" : tone },
  ];

  const ringSpecs =
    rings === 1
      ? [{ rad: r * 0.65, count: 6 }]
      : rings === 2
        ? [
            { rad: r * 0.44, count: 6 },
            { rad: r * 0.85, count: 12 },
          ]
        : [
            { rad: r * 0.34, count: 6 },
            { rad: r * 0.66, count: 12 },
            { rad: r * 0.94, count: 16 },
          ];

  ringSpecs.forEach((spec, rIdx) => {
    for (let i = 0; i < spec.count; i++) {
      const ang = (i / spec.count) * Math.PI * 2 + rIdx * 0.25;
      const t =
        tone === "mixed" ? TONE_RING[(i + rIdx) % TONE_RING.length] : tone;
      nodes.push({
        x: Math.round((cx + Math.cos(ang) * spec.rad) * 10) / 10,
        y: Math.round((cy + Math.sin(ang) * spec.rad) * 10) / 10,
        tone: t,
      });
    }
  });

  const maxDist = r * (rings === 3 ? 0.48 : 0.62);
  const edges: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      if (Math.hypot(dx, dy) <= maxDist) {
        edges.push({
          x1: nodes[i].x,
          y1: nodes[i].y,
          x2: nodes[j].x,
          y2: nodes[j].y,
        });
      }
    }
  }

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r + 4}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 3"
        opacity="0.35"
      />
      {edges.map((e, i) => (
        <line
          key={i}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke="currentColor"
          strokeWidth="0.85"
          opacity="0.55"
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={atomR}
          fill={FILL_CLASS[n.tone]}
          stroke="currentColor"
          strokeWidth="0.85"
        />
      ))}
      <DiagramLabel
        x={cx}
        y={labelPos === "top" ? cy - r - 18 : cy + r + 20}
        label={label}
        sub={sub}
      />
    </g>
  );
}

/** Multi-layer connected bipartite neural network / VAE graph */
export function NeuralNetGraph({
  x,
  y,
  w,
  h,
  layers,
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  layers: readonly number[];
  label?: string;
  sub?: string;
}) {
  const coords: Array<Array<{ cx: number; cy: number; tone: Tone }>> =
    layers.map((count, lIdx) => {
      const lx =
        layers.length === 1 ? x + w / 2 : x + (lIdx / (layers.length - 1)) * w;
      return Array.from({ length: count }, (_, nIdx) => {
        const ly =
          count === 1
            ? y + h / 2
            : y + ((nIdx + 0.5) / count) * h;
        const t: Tone =
          lIdx === 0
            ? "teal"
            : lIdx === layers.length - 1
              ? "coral"
              : TONE_RING[(lIdx + nIdx) % TONE_RING.length];
        return { cx: Math.round(lx), cy: Math.round(ly), tone: t };
      });
    });

  return (
    <g>
      {coords.slice(0, -1).map((layer, lIdx) =>
        layer.flatMap((src, sIdx) =>
          coords[lIdx + 1].map((dst, dIdx) => (
            <line
              key={`${lIdx}-${sIdx}-${dIdx}`}
              x1={src.cx}
              y1={src.cy}
              x2={dst.cx}
              y2={dst.cy}
              stroke="currentColor"
              strokeWidth="0.8"
              opacity="0.48"
            />
          )),
        ),
      )}
      {coords.flatMap((layer, lIdx) =>
        layer.map((node, nIdx) => (
          <circle
            key={`${lIdx}-${nIdx}`}
            cx={node.cx}
            cy={node.cy}
            r={5.2}
            fill={FILL_CLASS[node.tone]}
            stroke="currentColor"
            strokeWidth="0.95"
          />
        )),
      )}
      <DiagramLabel x={x + w / 2} y={y - 14} label={label} sub={sub} />
    </g>
  );
}

/** Multi-rail quantum circuit / LSTM logic gates */
export function QuantumCircuit({
  x,
  y,
  w,
  h,
  rails,
  gates,
  cnots = [],
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rails: number;
  gates: readonly { rail: number; col: number; text: string; tone: Tone }[];
  cnots?: readonly { col: number; ctrl: number; target: number }[];
  label?: string;
  sub?: string;
}) {
  const ry = (r: number) =>
    rails === 1 ? y + h / 2 : y + ((r + 0.5) / rails) * h;
  const cx = (col: number) => x + ((col + 0.5) / 3) * w;

  return (
    <g>
      {Array.from({ length: rails }, (_, r) => (
        <line
          key={r}
          x1={x}
          y1={ry(r)}
          x2={x + w}
          y2={ry(r)}
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.7"
        />
      ))}
      {cnots.map((c, idx) => (
        <g key={idx}>
          <line
            x1={cx(c.col)}
            y1={ry(c.ctrl)}
            x2={cx(c.col)}
            y2={ry(c.target)}
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <circle cx={cx(c.col)} cy={ry(c.ctrl)} r={3.5} fill="currentColor" />
          <circle
            cx={cx(c.col)}
            cy={ry(c.target)}
            r={7}
            className="meme-fill-paper"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1={cx(c.col)}
            y1={ry(c.target) - 7}
            x2={cx(c.col)}
            y2={ry(c.target) + 7}
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </g>
      ))}
      {gates.map((g, idx) => {
        const gx = cx(g.col) - 20;
        const gy = ry(g.rail) - 11;
        return (
          <g key={idx}>
            <rect
              x={gx}
              y={gy}
              width={40}
              height={22}
              rx={3}
              className={GATE_FILL[g.tone]}
              stroke="currentColor"
              strokeWidth="1.15"
            />
            <text
              x={gx + 20}
              y={gy + 14.5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="currentColor"
              className="meme-ink"
            >
              {g.text}
            </text>
          </g>
        );
      })}
      <DiagramLabel x={x + w / 2} y={y - 12} label={label} sub={sub} />
    </g>
  );
}

/** Beat frequency, Fourier packet, decoherence damping, BESS & harmonic curves */
export function WaveDiagram({
  x,
  y,
  w,
  h,
  mode,
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  mode: "beat" | "packet" | "damping" | "harmonics" | "telemetry" | "decomp";
  label?: string;
  sub?: string;
}) {
  const midY = y + h / 2;
  const pts = (fn: (t: number) => number, steps = 56) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      const px = Math.round((x + t * w) * 10) / 10;
      const py = Math.round((midY + fn(t) * (h * 0.42)) * 10) / 10;
      return `${i === 0 ? "M" : "L"}${px} ${py}`;
    }).join(" ");

  return (
    <g>
      {/* Coordinate axes */}
      <line
        x1={x}
        y1={y}
        x2={x}
        y2={y + h}
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <line
        x1={x}
        y1={midY}
        x2={x + w}
        y2={midY}
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      {mode === "beat" ? (
        <>
          <path
            d={pts((t) => Math.sin(t * Math.PI * 2) * 0.9)}
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 2"
            className="meme-stroke-sky"
            fill="none"
          />
          <path
            d={pts((t) => -Math.sin(t * Math.PI * 2) * 0.9)}
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 2"
            className="meme-stroke-sky"
            fill="none"
          />
          <path
            d={pts((t) => Math.sin(t * Math.PI * 2) * Math.sin(t * Math.PI * 18))}
            strokeWidth="1.5"
            className="meme-stroke-coral"
            fill="none"
          />
        </>
      ) : null}
      {mode === "packet" ? (
        <>
          <path
            d={pts((t) => Math.exp(-Math.pow((t - 0.5) * 4, 2)) * Math.sin(t * Math.PI * 16))}
            strokeWidth="1.6"
            className="meme-stroke-violet"
            fill="none"
          />
          <path
            d={pts((t) => -Math.exp(-Math.pow((t - 0.5) * 4, 2)) * 0.85)}
            strokeWidth="1.15"
            strokeDasharray="4 2"
            className="meme-stroke-gold"
            fill="none"
          />
        </>
      ) : null}
      {mode === "damping" ? (
        <>
          <path
            d={pts((t) => Math.exp(-t * 2.2) * Math.sin(t * Math.PI * 12))}
            strokeWidth="1.6"
            className="meme-stroke-teal"
            fill="none"
          />
          <path
            d={pts((t) => Math.exp(-t * 1.6) * Math.cos(t * Math.PI * 10) * 0.8)}
            strokeWidth="1.4"
            className="meme-stroke-coral"
            fill="none"
          />
          <path
            d={pts((t) => Math.exp(-t * 1.2) * Math.sin(t * Math.PI * 8 + 1) * 0.6)}
            strokeWidth="1.3"
            className="meme-stroke-gold"
            fill="none"
          />
        </>
      ) : null}
      {mode === "harmonics" ? (
        <>
          {[-0.5, 0, 0.5].map((off, idx) => (
            <path
              key={idx}
              d={pts((t) => off + Math.sin(t * Math.PI * (6 + idx * 4)) * 0.25)}
              strokeWidth="1.45"
              className={
                idx === 0
                  ? "meme-stroke-sky"
                  : idx === 1
                    ? "meme-stroke-violet"
                    : "meme-stroke-coral"
              }
              fill="none"
            />
          ))}
        </>
      ) : null}
      {mode === "telemetry" ? (
        <>
          <path
            d={pts((t) => (t < 0.35 ? -0.2 : t < 0.55 ? 0.85 : 0.15 * Math.sin(t * 20)))}
            strokeWidth="1.65"
            className="meme-stroke-teal"
            fill="none"
          />
          <path
            d={pts((t) => 0.45 - t * 0.8 + 0.1 * Math.cos(t * 14))}
            strokeWidth="1.4"
            strokeDasharray="4 2"
            className="meme-stroke-gold"
            fill="none"
          />
        </>
      ) : null}
      {mode === "decomp" ? (
        <>
          <path
            d={pts((t) => 0.4 - t * 0.75 + Math.sin(t * Math.PI * 10) * 0.22)}
            strokeWidth="1.5"
            className="meme-stroke-sky"
            fill="none"
          />
          <path
            d={pts((t) => 0.4 - t * 0.75)}
            strokeWidth="1.35"
            strokeDasharray="3 2"
            className="meme-stroke-coral"
            fill="none"
          />
        </>
      ) : null}
      <DiagramLabel x={x + w / 2} y={y - 12} label={label} sub={sub} />
    </g>
  );
}

/** High-contrast dark-framed rainbow heatmaps, STFT bars, and radial starbursts */
export function SpectralAperture({
  x,
  y,
  w,
  h,
  variant,
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  variant: "starburst" | "heatmap" | "waterfall" | "dispersion";
  label?: string;
  sub?: string;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const clipId = `clip-${variant}-${Math.round(x)}-${Math.round(y)}`;

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={x} y={y} width={w} height={h} rx={4} />
        </clipPath>
      </defs>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        className="meme-aperture"
        strokeWidth="1.4"
      />
      <g clipPath={`url(#${clipId})`}>
        {variant === "starburst" ? (
          <>
            <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.48} fill="url(#grad-starburst)" opacity="0.65" />
            {Array.from({ length: 24 }, (_, i) => {
              const ang = (i / 24) * Math.PI * 2;
              const len = Math.max(w, h) * 0.72;
              const x2 = Math.round(cx + Math.cos(ang) * len);
              const y2 = Math.round(cy + Math.sin(ang) * len);
              const sc =
                i % 4 === 0
                  ? "meme-stroke-cyan"
                  : i % 4 === 1
                    ? "meme-stroke-gold"
                    : i % 4 === 2
                      ? "meme-stroke-magenta"
                      : "meme-stroke-sky";
              return (
                <line
                  key={i}
                  x1={cx}
                  y1={cy}
                  x2={x2}
                  y2={y2}
                  strokeWidth={i % 2 === 0 ? "1.6" : "0.95"}
                  className={sc}
                  opacity="0.88"
                />
              );
            })}
            <circle cx={cx} cy={cy} r={9} fill="url(#grad-sphere-gold)" />
            <circle cx={cx} cy={cy} r={4} className="meme-fill-paper" />
          </>
        ) : null}
        {variant === "heatmap" ? (
          <>
            <rect
              x={x + 4}
              y={y + 4}
              width={w - 8}
              height={h - 8}
              fill="url(#grad-spec-horiz)"
              opacity="0.88"
            />
            <ellipse
              cx={cx}
              cy={cy}
              rx={w * 0.16}
              ry={h * 0.34}
              fill="url(#grad-starburst)"
            />
            {[-0.25, 0, 0.25].map((dx, i) => (
              <line
                key={i}
                x1={cx + dx * w}
                y1={y + 4}
                x2={cx + dx * w}
                y2={y + h - 4}
                stroke="currentColor"
                className="meme-stroke-cyan"
                strokeWidth="0.7"
                opacity="0.4"
              />
            ))}
          </>
        ) : null}
        {variant === "waterfall" ? (
          <rect
            x={x + 3}
            y={y + 3}
            width={w - 6}
            height={h - 6}
            fill="url(#grad-spec-vert)"
            opacity="0.92"
          />
        ) : null}
        {variant === "dispersion" ? (
          <>
            <rect
              x={x + 2}
              y={y + 2}
              width={w - 4}
              height={h - 4}
              fill="url(#grad-spec-horiz)"
              opacity="0.75"
            />
            <path
              d={`M${x} ${y + h * 0.8} Q${cx} ${y + h * 0.1} ${x + w} ${y + h * 0.8}`}
              strokeWidth="2"
              className="meme-stroke-gold"
              fill="none"
            />
            <path
              d={`M${x} ${y + h * 0.2} Q${cx} ${y + h * 0.9} ${x + w} ${y + h * 0.2}`}
              strokeWidth="2"
              className="meme-stroke-cyan"
              fill="none"
            />
          </>
        ) : null}
      </g>
      <DiagramLabel x={cx} y={y - 11} label={label} sub={sub} />
    </g>
  );
}

/** Bloch manifold sphere, glowing flux core, or Hamiltonian sphere */
export function ManifoldSphere({
  cx,
  cy,
  r,
  variant,
  label,
  sub,
}: {
  cx: number;
  cy: number;
  r: number;
  variant: "flux" | "bloch" | "core";
  label?: string;
  sub?: string;
}) {
  const toneUrl =
    variant === "flux" || variant === "core"
      ? "url(#grad-sphere-coral)"
      : "url(#grad-sphere-violet)";

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={toneUrl}
        stroke="currentColor"
        strokeWidth="1.35"
      />
      {variant === "flux" ? (
        <>
          {Array.from({ length: 12 }, (_, i) => {
            const ang = (i / 12) * Math.PI * 2;
            const x1 = Math.round(cx + Math.cos(ang) * (r + 3));
            const y1 = Math.round(cy + Math.sin(ang) * (r + 3));
            const x2 = Math.round(cx + Math.cos(ang) * (r + 22));
            const y2 = Math.round(cy + Math.sin(ang) * (r + 22));
            return (
              <g key={i}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth="1.6"
                  className={i % 2 === 0 ? "meme-stroke-coral" : "meme-stroke-sky"}
                />
                <circle
                  cx={x2}
                  cy={y2}
                  r={2.5}
                  className={i % 2 === 0 ? "meme-fill-coral" : "meme-fill-sky"}
                />
              </g>
            );
          })}
        </>
      ) : null}
      {variant === "bloch" ? (
        <>
          <ellipse
            cx={cx}
            cy={cy}
            rx={r}
            ry={r * 0.32}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx={r * 0.36}
            ry={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.95"
            strokeDasharray="3 2"
          />
          <line
            x1={cx}
            y1={cy - r - 10}
            x2={cx}
            y2={cy + r + 10}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <line
            x1={cx - r - 10}
            y1={cy}
            x2={cx + r + 10}
            y2={cy}
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <line
            x1={cx}
            y1={cy}
            x2={cx + r * 0.65}
            y2={cy - r * 0.65}
            strokeWidth="2"
            className="meme-stroke-gold"
          />
          <circle cx={cx + r * 0.65} cy={cy - r * 0.65} r={3.5} className="meme-fill-gold" />
        </>
      ) : null}
      <DiagramLabel
        x={cx}
        y={variant === "flux" ? cy - r - 32 : cy - r - 18}
        label={label}
        sub={sub}
      />
    </g>
  );
}

/** Framed text/equation/legend/tree/matrix/contour boxes inside canopy */
export function CanopyInfoBox({
  x,
  y,
  w,
  h,
  title,
  lines,
  tone = "paper",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  lines: readonly string[];
  tone?: "paper" | "teal" | "sky" | "gold";
}) {
  const fill =
    tone === "teal"
      ? "meme-fill-wash-teal"
      : tone === "sky"
        ? "meme-fill-wash-sky"
        : tone === "gold"
          ? "meme-fill-wash-gold"
          : "meme-fill-paper";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        className={fill}
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {title ? (
        <text
          x={x + 10}
          y={y + 18}
          fontSize="11.5"
          fontWeight="700"
          fill="currentColor"
          className="meme-ink"
        >
          {title}
        </text>
      ) : null}
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + 10}
          y={y + (title ? 34 : 18) + i * 14.5}
          fontSize="10.5"
          fontWeight="500"
          fill="currentColor"
          className="meme-muted"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** Stacked orbitals (s, p, d, f) & gradient contour ellipses */
export function MiniMathShape({
  x,
  y,
  w,
  h,
  kind,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "orbitals" | "contours" | "tree" | "svd" | "bars" | "hex" | "spiral";
  label?: string;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;

  return (
    <g>
      {kind === "orbitals" ? (
        <>
          <circle cx={cx} cy={y + h * 0.2} r={8} fill="url(#grad-sphere-sky)" stroke="currentColor" strokeWidth="1" />
          <ellipse cx={cx - 8} cy={y + h * 0.5} rx={8} ry={5} fill="url(#grad-sphere-coral)" stroke="currentColor" strokeWidth="1" />
          <ellipse cx={cx + 8} cy={y + h * 0.5} rx={8} ry={5} fill="url(#grad-sphere-teal)" stroke="currentColor" strokeWidth="1" />
          <ellipse cx={cx - 8} cy={y + h * 0.8} rx={9} ry={5} transform={`rotate(35 ${cx - 8} ${y + h * 0.8})`} fill="url(#grad-sphere-gold)" stroke="currentColor" strokeWidth="0.9" />
          <ellipse cx={cx + 8} cy={y + h * 0.8} rx={9} ry={5} transform={`rotate(-35 ${cx + 8} ${y + h * 0.8})`} fill="url(#grad-sphere-violet)" stroke="currentColor" strokeWidth="0.9" />
        </>
      ) : null}
      {kind === "contours" ? (
        <>
          {[1, 0.72, 0.45, 0.22].map((s, idx) => (
            <ellipse
              key={idx}
              cx={cx + idx * 4}
              cy={cy}
              rx={w * 0.45 * s}
              ry={h * 0.4 * s}
              transform={`rotate(-18 ${cx} ${cy})`}
              fill="none"
              strokeWidth="1.25"
              className={
                idx === 0
                  ? "meme-stroke-sky"
                  : idx === 1
                    ? "meme-stroke-teal"
                    : idx === 2
                      ? "meme-stroke-gold"
                      : "meme-stroke-coral"
              }
            />
          ))}
          <line x1={x + 12} y1={y + h - 10} x2={cx + 8} y2={cy} stroke="currentColor" strokeWidth="1.4" />
        </>
      ) : null}
      {kind === "tree" ? (
        <>
          <line x1={cx} y1={y + 12} x2={cx - w * 0.28} y2={cy} stroke="currentColor" strokeWidth="1.2" />
          <line x1={cx} y1={y + 12} x2={cx + w * 0.28} y2={cy} stroke="currentColor" strokeWidth="1.2" />
          <line x1={cx - w * 0.28} y1={cy} x2={cx - w * 0.4} y2={y + h - 10} stroke="currentColor" strokeWidth="1.1" />
          <line x1={cx - w * 0.28} y1={cy} x2={cx - w * 0.14} y2={y + h - 10} stroke="currentColor" strokeWidth="1.1" />
          <line x1={cx + w * 0.28} y1={cy} x2={cx + w * 0.14} y2={y + h - 10} stroke="currentColor" strokeWidth="1.1" />
          <line x1={cx + w * 0.28} y1={cy} x2={cx + w * 0.4} y2={y + h - 10} stroke="currentColor" strokeWidth="1.1" />
          <circle cx={cx} cy={y + 12} r={7} fill="url(#grad-sphere-sky)" stroke="currentColor" strokeWidth="1" />
          <circle cx={cx - w * 0.28} cy={cy} r={6} fill="url(#grad-sphere-teal)" stroke="currentColor" strokeWidth="1" />
          <circle cx={cx + w * 0.28} cy={cy} r={6} fill="url(#grad-sphere-gold)" stroke="currentColor" strokeWidth="1" />
          {[-0.4, -0.14, 0.14, 0.4].map((dx, i) => (
            <rect
              key={i}
              x={cx + dx * w - 6}
              y={y + h - 15}
              width={12}
              height={10}
              rx={2}
              className={i % 2 === 0 ? "meme-fill-teal" : "meme-fill-coral"}
              stroke="currentColor"
              strokeWidth="0.9"
            />
          ))}
        </>
      ) : null}
      {kind === "svd" ? (
        <>
          <rect x={x + 6} y={y + 10} width={28} height={h - 20} rx={2} className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.1" />
          <rect x={x + 42} y={y + 16} width={24} height={h - 32} rx={2} className="meme-fill-wash-gold" stroke="currentColor" strokeWidth="1.1" />
          <line x1={x + 42} y1={y + 16} x2={x + 66} y2={y + h - 16} strokeWidth="1.8" className="meme-stroke-coral" />
          <rect x={x + 74} y={y + 20} width={34} height={h - 40} rx={2} className="meme-fill-wash-teal" stroke="currentColor" strokeWidth="1.1" />
        </>
      ) : null}
      {kind === "bars" ? (
        <>
          {[0.8, 0.52, -0.35, 0.28, -0.18, 0.65, -0.45, 0.15].map((v, i) => {
            const bx = x + 8 + i * ((w - 16) / 8);
            const bh = Math.abs(v) * (h * 0.42);
            const by = v >= 0 ? cy - bh : cy;
            return (
              <rect
                key={i}
                x={bx}
                y={by}
                width={6}
                height={bh}
                className={v >= 0 ? "meme-fill-sky" : "meme-fill-coral"}
              />
            );
          })}
          <line x1={x + 4} y1={cy} x2={x + w - 4} y2={cy} stroke="currentColor" strokeWidth="1" />
        </>
      ) : null}
      {kind === "hex" ? (
        <>
          <polygon
            points={Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return `${Math.round(cx + Math.cos(a) * 28)},${Math.round(cy + Math.sin(a) * 28)}`;
            }).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <circle
                key={i}
                cx={cx + Math.cos(a) * 28}
                cy={cy + Math.sin(a) * 28}
                r={5.5}
                fill={FILL_CLASS[TONE_RING[i % TONE_RING.length]]}
                stroke="currentColor"
                strokeWidth="0.9"
              />
            );
          })}
        </>
      ) : null}
      {kind === "spiral" ? (
        <path
          d={Array.from({ length: 48 }, (_, i) => {
            const a = i * 0.35;
            const rad = (w * 0.42) * (1 - i / 55);
            const sx = Math.round(cx + Math.cos(a) * rad);
            const sy = Math.round(cy + Math.sin(a) * (rad * 0.85));
            return `${i === 0 ? "M" : "L"}${sx} ${sy}`;
          }).join(" ")}
          fill="none"
          strokeWidth="1.6"
          className="meme-stroke-magenta"
        />
      ) : null}
      <DiagramLabel x={cx} y={y - 10} label={label} />
    </g>
  );
}

/** Shared wrapper spacing inside SVG */
export function CanopyGroup({ children }: { children: ReactNode }) {
  return <g className="meme-ink">{children}</g>;
}
