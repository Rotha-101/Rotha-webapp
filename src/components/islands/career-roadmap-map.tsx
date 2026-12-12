"use client";

import { useState } from "react";

// ---------------------------------------------------------------------------
// Inline Lucide-style stroke icons (self-contained single-file component)
// ---------------------------------------------------------------------------

function MapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function RouteIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </svg>
  );
}

function ZoomInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
      <line x1="11" x2="11" y1="8" y2="14" />
      <line x1="8" x2="14" y1="11" y2="11" />
    </svg>
  );
}

function ZoomOutIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
      <line x1="8" x2="14" y1="11" y2="11" />
    </svg>
  );
}

function RotateCcwIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function NavigationIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

function CompassRoseGraphic() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="size-24 text-fg-subtle opacity-60"
    >
      <circle
        cx="60"
        cy="60"
        r="50"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
      <path d="M60 12 L68 52 L108 60 L68 68 L60 108 L52 68 L12 60 L52 52 Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M60 12 L64 52 L60 60 L56 52 Z" fill="var(--accent-fg)" opacity="0.85" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
      <text
        x="60"
        y="9"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1"
      >
        N
      </text>
      <text x="115" y="63" textAnchor="middle" fill="currentColor" fontSize="8" opacity="0.75">
        E
      </text>
      <text x="60" y="118" textAnchor="middle" fill="currentColor" fontSize="8" opacity="0.75">
        S
      </text>
      <text x="5" y="63" textAnchor="middle" fill="currentColor" fontSize="8" opacity="0.75">
        W
      </text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Waypoint Data
// ---------------------------------------------------------------------------

type WaypointTone = "amber" | "blue" | "emerald";
type ViewMode = "map" | "timeline" | "overview";

type CareerWaypoint = {
  readonly id: string;
  readonly number: string;
  readonly pinTitle: string;
  readonly stationLabel: string;
  readonly headerLine: string;
  readonly period: string;
  readonly title: string;
  readonly organization: string;
  readonly bullets: readonly string[];
  readonly tags: readonly string[];
  readonly tone: WaypointTone;
  readonly sector: string;
  readonly active?: boolean;
  readonly positionClass: string;
};

const WAYPOINTS: readonly CareerWaypoint[] = [
  {
    id: "sunrise",
    number: "01",
    pinTitle: "START",
    stationLabel: "Origin Station",
    headerLine: "01 • Sunrise Institute • Origin Station",
    period: "Jan 2024 – Feb 2025 · 1 yr 2 mos",
    title: "Instructor – Data Science",
    organization: "Sunrise Institute · Data & Tech Academy",
    bullets: [
      "Train future analysts in data science, predictive modeling, machine learning, and analytical workflows.",
      "Mentored students on real-world projects, machine learning, and data engineering fundamentals.",
    ],
    tags: [
      "Data Science",
      "Machine Learning",
      "Python",
      "Mentorship",
      "Curriculum Design",
    ],
    tone: "amber",
    sector: "Academia & Instruction",
    positionClass: "lg:col-start-1 lg:row-start-1",
  },
  {
    id: "planning",
    number: "02",
    pinTitle: "ECONOMIC RESEARCH",
    stationLabel: "Public Sector Research",
    headerLine: "02 • Ministry of Planning • Public Sector Research",
    period: "Feb 2025 – Oct 2025 · 9 mos",
    title: "Associate Data Scientist",
    organization: "Ministry of Planning, Cambodia · Government",
    bullets: [
      "Developed a hybrid inflation forecasting model (XGBoost + LSTM + SARIMAX), improving accuracy of national economic projections.",
      "Engineered end-to-end data pipelines for macroeconomic indicators, including statistical cleaning, feature engineering, and stationarity testing.",
      "Analyzed global commodities & domestic drivers, producing interactive dashboards and reports.",
    ],
    tags: [
      "Macroeconomic Forecasting",
      "Hybrid Modeling (XGBoost + LSTM)",
      "SARIMAX",
      "National Projections",
      "Data Pipelines",
    ],
    tone: "blue",
    sector: "Econometric Forecasting",
    positionClass: "lg:col-start-2 lg:row-start-2",
  },
  {
    id: "schneitec",
    number: "03",
    pinTitle: "ACTIVE STATION",
    stationLabel: "Active Milestone",
    headerLine: "03 • SchneiTec • Active Milestone",
    period: "Dec 2025 – Present · 1 yr 1 mo",
    title: "BESS Data / Systems Engineer",
    organization: "SchneiTec · Energy Storage Engineering · Phnom Penh",
    bullets: [
      "Analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms.",
      "Build and maintain interactive dashboards for real-time monitoring of grid and plant performance.",
      "Monitor battery State of Charge (SOC), optimize charge/discharge cycles, and detect power fluctuations.",
    ],
    tags: [
      "BESS Telemetry",
      "SCADA & EMS",
      "Active & Reactive Power",
      "SOC Optimization",
      "Time-Series Analytics",
      "Python",
    ],
    tone: "emerald",
    sector: "Utility BESS & SCADA",
    active: true,
    positionClass: "lg:col-start-1 lg:row-start-3",
  },
];

const TONE_STYLES: Record<
  WaypointTone,
  {
    readonly pinBg: string;
    readonly pinRing: string;
    readonly pinText: string;
    readonly badge: string;
    readonly cardHighlight: string;
    readonly bulletDot: string;
    readonly stripeColor: string;
  }
> = {
  amber: {
    pinBg: "bg-attention-subtle border-attention-muted",
    pinRing: "ring-attention-muted",
    pinText: "text-attention",
    badge:
      "inline-flex items-center gap-1.5 rounded-full border border-attention-muted bg-attention-subtle px-2.5 py-0.5 text-caption font-semibold text-attention",
    cardHighlight: "border-attention-muted ring-2 ring-attention-muted shadow-md",
    bulletDot: "bg-attention",
    stripeColor: "var(--attention-fg)",
  },
  blue: {
    pinBg: "bg-accent-subtle border-accent-muted",
    pinRing: "ring-accent-muted",
    pinText: "text-accent",
    badge:
      "inline-flex items-center gap-1.5 rounded-full border border-accent-muted bg-accent-subtle px-2.5 py-0.5 text-caption font-semibold text-accent",
    cardHighlight: "border-accent-muted ring-2 ring-accent-muted shadow-md",
    bulletDot: "bg-accent-emphasis",
    stripeColor: "var(--accent-fg)",
  },
  emerald: {
    pinBg: "bg-success-subtle border-success-muted",
    pinRing: "ring-success-muted",
    pinText: "text-success",
    badge:
      "inline-flex items-center gap-1.5 rounded-full border border-success-muted bg-success-subtle px-2.5 py-0.5 text-caption font-semibold text-success",
    cardHighlight: "border-success-muted ring-2 ring-success-muted shadow-md",
    bulletDot: "bg-success",
    stripeColor: "var(--success-fg)",
  },
};

function joinClasses(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

// ---------------------------------------------------------------------------
// Shared Waypoint Station Card
// ---------------------------------------------------------------------------

function WaypointCard({
  wp,
  isSelected,
  onHover,
  onSelect,
}: {
  wp: CareerWaypoint;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const styles = TONE_STYLES[wp.tone];

  return (
    <article
      onMouseEnter={() => onHover(wp.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(wp.id)}
      className={joinClasses(
        "relative flex flex-col gap-4 rounded-lg border bg-canvas p-5 sm:p-6 text-left cursor-pointer transition-all duration-200",
        isSelected
          ? styles.cardHighlight
          : "border-line hover:border-line-strong hover:shadow-sm",
      )}
    >

      {/* Station Header & Period */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line-muted">
        <span className={styles.badge}>
          <MapPinIcon className="size-3.5" />
          <span>{wp.headerLine}</span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas-subtle px-2.5 py-1 text-caption font-mono font-medium tabular-nums text-fg-muted">
          {wp.period}
        </span>
      </div>

      {/* Role Title & Active Role Pill */}
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-title-card font-semibold text-fg">{wp.title}</h3>
          {wp.active ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-success-muted bg-success-subtle px-2.5 py-0.5 text-caption font-semibold text-success">
              <span className="size-2 rounded-full bg-success" />
              Active Role
            </span>
          ) : null}
        </div>
        <p className="text-body font-medium text-fg-muted">{wp.organization}</p>
      </div>

      {/* Key Work Bullets */}
      <div className="flex flex-col gap-2">
        <span className="text-caption font-semibold uppercase tracking-wider text-fg-subtle">
          Key Work
        </span>
        <ul role="list" className="flex flex-col gap-2">
          {wp.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={joinClasses(
                  "mt-2 size-1.5 shrink-0 rounded-full",
                  styles.bulletDot,
                )}
              />
              <span className="text-body text-fg leading-relaxed">
                {bullet}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech & Domain Tags */}
      <ul
        role="list"
        className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-line-muted"
      >
        {wp.tags.map((tag) => (
          <li key={tag}>
            <span className="inline-flex items-center h-6 px-2.5 rounded-md border border-line bg-canvas-subtle font-mono text-caption font-medium text-fg-muted">
              {tag}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Main Component: CareerRoadmapMap
// ---------------------------------------------------------------------------

export function CareerRoadmapMap() {
  const [viewMode, setViewMode] = useState<ViewMode>("map");
  const [selectedId, setSelectedId] = useState<string>("schneitec");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  const activeId = hoveredId ?? selectedId;
  const activeWaypoint =
    WAYPOINTS.find((w) => w.id === activeId) ?? WAYPOINTS[WAYPOINTS.length - 1];

  const handleZoomIn = () =>
    setZoom((z) => Math.min(1.15, Math.round((z + 0.05) * 100) / 100));
  const handleZoomOut = () =>
    setZoom((z) => Math.max(0.85, Math.round((z - 0.05) * 100) / 100));
  const handleReset = () => {
    setZoom(1);
    setSelectedId("schneitec");
    setHoveredId(null);
  };

  return (
    <div className="rounded-lg border border-line bg-canvas-inset overflow-hidden shadow-xs">
      {/* Top Cartographic Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-canvas-subtle text-accent">
            <NavigationIcon className="size-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-fg">
              Career Journey Roadmap
            </span>
            <span className="text-caption text-fg-muted">
              Phnom Penh Corridor · 3 Milestones · Jan 2024 – Present
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Toggles */}
          <div
            role="group"
            aria-label="Roadmap view mode"
            className="inline-flex items-center rounded-md border border-line bg-canvas-subtle p-0.5 gap-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("map")}
              aria-pressed={viewMode === "map"}
              className={joinClasses(
                "inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-caption font-medium transition-colors cursor-pointer",
                viewMode === "map"
                  ? "bg-canvas text-fg shadow-xs border border-line-muted"
                  : "text-fg-muted hover:text-fg",
              )}
            >
              <MapIcon className="size-3.5" />
              <span>Map View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("timeline")}
              aria-pressed={viewMode === "timeline"}
              className={joinClasses(
                "inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-caption font-medium transition-colors cursor-pointer",
                viewMode === "timeline"
                  ? "bg-canvas text-fg shadow-xs border border-line-muted"
                  : "text-fg-muted hover:text-fg",
              )}
            >
              <ClockIcon className="size-3.5" />
              <span>Timeline View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("overview")}
              aria-pressed={viewMode === "overview"}
              className={joinClasses(
                "inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-caption font-medium transition-colors cursor-pointer",
                viewMode === "overview"
                  ? "bg-canvas text-fg shadow-xs border border-line-muted"
                  : "text-fg-muted hover:text-fg",
              )}
            >
              <RouteIcon className="size-3.5" />
              <span>Route Overview</span>
            </button>
          </div>

          {/* Interactive Map Zoom Controls */}
          <div
            role="group"
            aria-label="Map zoom controls"
            className="hidden sm:inline-flex items-center rounded-md border border-line bg-canvas-subtle p-0.5 gap-0.5"
          >
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={viewMode !== "map" || zoom <= 0.85}
              aria-label="Zoom out map"
              title="Zoom out"
              className="inline-flex size-7 items-center justify-center rounded-sm text-fg-muted hover:bg-canvas hover:text-fg disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ZoomOutIcon className="size-3.5" />
            </button>
            <span className="px-2 text-caption font-mono tabular-nums text-fg-muted">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={viewMode !== "map" || zoom >= 1.15}
              aria-label="Zoom in map"
              title="Zoom in"
              className="inline-flex size-7 items-center justify-center rounded-sm text-fg-muted hover:bg-canvas hover:text-fg disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ZoomInIcon className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset map view"
              title="Reset view"
              className="inline-flex size-7 items-center justify-center rounded-sm text-fg-muted hover:bg-canvas hover:text-fg transition-colors cursor-pointer"
            >
              <RotateCcwIcon className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* VIEW 1: INTERACTIVE CARTOGRAPHIC MAP VIEW                         */}
      {/* ================================================================= */}
      {viewMode === "map" ? (
        <div className="relative career-map-grid p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {/* Topographic Contour SVG Overlay + Winding Career Path Highway */}
          <svg
            viewBox="0 0 1200 1080"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Subtle Topographic Elevation Contour Curves */}
            <g
              fill="none"
              stroke="var(--border-default)"
              strokeWidth="1"
              opacity="0.35"
            >
              <path d="M-60,180 C180,90 360,260 620,160 C890,60 1040,190 1280,110" />
              <path d="M-80,240 C210,150 400,330 680,210 C940,110 1070,250 1280,180" />
              <path d="M-40,560 C240,460 440,650 760,520 C1020,420 1120,560 1280,490" />
              <path d="M-60,640 C260,540 480,710 790,590 C1050,490 1150,620 1280,570" />
              <path d="M-40,930 C220,840 480,990 780,880 C980,810 1120,920 1280,870" />
              <ellipse cx="960" cy="190" rx="180" ry="90" strokeDasharray="6 6" />
              <ellipse cx="220" cy="540" rx="190" ry="105" strokeDasharray="5 7" />
              <ellipse cx="920" cy="860" rx="220" ry="110" strokeDasharray="4 6" />
            </g>

            {/* Winding Highway Casing (Dark/Light Neutral Shoulder) */}
            <path
              d="M 280 95 C 560 95, 760 220, 880 430 C 980 610, 620 710, 310 790"
              fill="none"
              stroke="var(--border-emphasis)"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.22"
            />
            <path
              d="M 280 95 C 560 95, 760 220, 880 430 C 980 610, 620 710, 310 790"
              fill="none"
              stroke="var(--bg-canvas)"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* Highway Leg 1: Sunrise Institute -> Ministry of Planning */}
            <path
              d="M 280 95 C 560 95, 760 220, 880 430"
              fill="none"
              stroke={
                activeId === "sunrise" || activeId === "planning"
                  ? "var(--accent-fg)"
                  : "var(--border-emphasis)"
              }
              strokeWidth={
                activeId === "sunrise" || activeId === "planning" ? "3.5" : "2.5"
              }
              strokeDasharray="10 8"
              strokeLinecap="round"
            />

            {/* Highway Leg 2: Ministry of Planning -> SchneiTec */}
            <path
              d="M 880 430 C 980 610, 620 710, 310 790"
              fill="none"
              stroke={
                activeId === "planning" || activeId === "schneitec"
                  ? "var(--success-fg)"
                  : "var(--border-emphasis)"
              }
              strokeWidth={
                activeId === "planning" || activeId === "schneitec" ? "3.5" : "2.5"
              }
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Interactive Zoomable Map Grid */}
          <div
            className="relative z-10 flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-8 transition-transform duration-300 ease-out origin-top"
            style={{ transform: `scale(${zoom})` }}
          >
            {/* Top-Right Open Map Quadrant: Compass Rose & Route Header */}
            <div className="hidden lg:flex lg:col-start-2 lg:row-start-1 flex-col items-end justify-between p-4">
              <div className="flex items-center gap-4 rounded-lg border border-line bg-canvas p-4 shadow-xs">
                <CompassRoseGraphic />
                <div className="flex flex-col gap-1 text-right">
                  <span className="text-caption font-mono uppercase tracking-wider text-fg-muted">
                    Route Telemetry
                  </span>
                  <span className="text-title-sm font-semibold text-fg">
                    11.5564° N, 104.9282° E
                  </span>
                  <span className="text-caption text-fg-muted">
                    Focused Pin:{" "}
                    <strong className="text-fg">{activeWaypoint.number} • {activeWaypoint.pinTitle}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Middle-Left Open Map Quadrant: Active Leg Telemetry */}
            <div className="hidden lg:flex lg:col-start-1 lg:row-start-2 items-center justify-center p-4">
              <div className="max-w-xs rounded-lg border border-line bg-canvas p-4 shadow-xs flex flex-col gap-2">
                <span className="text-caption font-mono uppercase tracking-wider text-fg-subtle">
                  Career Progression Path
                </span>
                <p className="text-body text-fg">
                  Data Science Instruction → Public Sector Econometrics → Real-Time Utility BESS &amp; SCADA Systems
                </p>
              </div>
            </div>

            {/* Bottom-Right Open Map Quadrant: Map Legend */}
            <div className="lg:col-start-2 lg:row-start-3 flex items-end justify-start lg:justify-end">
              <div className="w-full max-w-sm rounded-lg border border-line bg-canvas p-4 shadow-xs flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-line-muted pb-2">
                  <span className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                    Map Legend &amp; Stations
                  </span>
                  <span className="text-caption font-mono text-fg-subtle">
                    3 Pins
                  </span>
                </div>
                <ul role="list" className="flex flex-col gap-2">
                  {WAYPOINTS.map((wp) => {
                    const st = TONE_STYLES[wp.tone];
                    const selected = activeId === wp.id;
                    return (
                      <li key={wp.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(wp.id)}
                          onMouseEnter={() => setHoveredId(wp.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          className={joinClasses(
                            "w-full flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left transition-colors cursor-pointer",
                            selected
                              ? "border-line-strong bg-canvas-subtle text-fg"
                              : "border-transparent hover:bg-canvas-subtle text-fg-muted",
                          )}
                        >
                          <span className="inline-flex items-center gap-2 text-caption font-medium">
                            <span
                              className={joinClasses(
                                "size-2.5 rounded-full",
                                st.bulletDot,
                              )}
                            />
                            <span>
                              {wp.number} · {wp.pinTitle}
                            </span>
                          </span>
                          <span className="text-caption font-mono text-fg-subtle">
                            {wp.sector}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Waypoint Cards + Interactive Floating Pins in Zig-Zag Slots */}
            {WAYPOINTS.map((wp) => {
              const st = TONE_STYLES[wp.tone];
              const isSelected = activeId === wp.id;

              const pinBanner = (
                <div className="flex items-center justify-between gap-2 pb-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(wp.id);
                    }}
                    className={joinClasses(
                      "relative inline-flex items-center gap-2 rounded-full border px-3 py-1 text-caption font-bold tracking-wider transition-transform cursor-pointer",
                      st.pinBg,
                      st.pinText,
                      isSelected ? "scale-105 shadow-xs" : "",
                    )}
                  >
                    {wp.active ? (
                      <span
                        aria-hidden="true"
                        className="career-beacon-ring absolute inset-0 rounded-full border border-success"
                      />
                    ) : null}
                    <span
                      className={joinClasses(
                        "size-2.5 rounded-full",
                        st.bulletDot,
                      )}
                    />
                    <span>
                      WAYPOINT {wp.number} — {wp.pinTitle}
                    </span>
                  </button>

                  <span className="text-caption font-mono text-fg-subtle">
                    Station {wp.number}/03
                  </span>
                </div>
              );

              return (
                <div key={wp.id} className={joinClasses(wp.positionClass, "flex flex-col gap-2.5")}>
                  {pinBanner}
                  <WaypointCard
                    wp={wp}
                    isSelected={isSelected}
                    onHover={setHoveredId}
                    onSelect={setSelectedId}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* ================================================================= */}
      {/* VIEW 2: VERTICAL TIMELINE VIEW (Great on mobile + linear flow)     */}
      {/* ================================================================= */}
      {viewMode === "timeline" ? (
        <div className="p-4 sm:p-8 career-map-grid">
          <ol
            role="list"
            className="relative mx-auto max-w-4xl flex flex-col gap-6 pl-8 sm:pl-10"
          >
            {/* Vertical Highway Connector Spine */}
            <div
              aria-hidden="true"
              className="absolute left-3.5 sm:left-4 top-6 bottom-6 w-0.5 bg-line-strong"
            />

            {WAYPOINTS.map((wp) => {
              const st = TONE_STYLES[wp.tone];
              const isSelected = activeId === wp.id;
              return (
                <li key={wp.id} className="relative">
                  {/* Interactive Spine Pin */}
                  <button
                    type="button"
                    aria-label={`Select Waypoint ${wp.number}: ${wp.pinTitle}`}
                    onClick={() => setSelectedId(wp.id)}
                    className={joinClasses(
                      "absolute -left-8 sm:-left-10 top-6 flex size-7 sm:size-8 items-center justify-center rounded-full border text-caption font-bold transition-transform cursor-pointer",
                      st.pinBg,
                      st.pinText,
                      isSelected ? "scale-110 ring-4 " + st.pinRing : "",
                    )}
                  >
                    {wp.number}
                  </button>

                  <WaypointCard
                    wp={wp}
                    isSelected={isSelected}
                    onHover={setHoveredId}
                    onSelect={setSelectedId}
                  />
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}

      {/* ================================================================= */}
      {/* VIEW 3: ROUTE OVERVIEW                                             */}
      {/* ================================================================= */}
      {viewMode === "overview" ? (
        <div className="p-4 sm:p-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-line bg-canvas p-5 flex flex-col gap-1">
              <span className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                Total Career Journey
              </span>
              <span className="text-title-lg font-semibold text-fg tabular-nums">
                2 yrs 1 mo+
              </span>
              <span className="text-caption text-fg-muted">
                Jan 2024 – Present · Continuous growth
              </span>
            </div>

            <div className="rounded-lg border border-line bg-canvas p-5 flex flex-col gap-1">
              <span className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                Completed &amp; Active Stations
              </span>
              <span className="text-title-lg font-semibold text-fg tabular-nums">
                3 Milestones
              </span>
              <span className="text-caption text-fg-muted">
                Academia → Government → Clean Energy
              </span>
            </div>

            <div className="rounded-lg border border-success-muted bg-success-subtle p-5 flex flex-col gap-1">
              <span className="text-caption font-semibold uppercase tracking-wider text-success">
                Current Active Milestone
              </span>
              <span className="text-title-lg font-semibold text-fg">
                SchneiTec BESS
              </span>
              <span className="text-caption text-fg-muted">
                EMS &amp; SCADA Time-Series Engineering
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {WAYPOINTS.map((wp) => {
              const st = TONE_STYLES[wp.tone];
              return (
                <div
                  key={wp.id}
                  className="rounded-lg border border-line bg-canvas p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <span className={st.badge}>{wp.headerLine}</span>
                    <h3 className="text-title-sm font-semibold text-fg">
                      {wp.title}
                    </h3>
                    <p className="text-caption text-fg-muted">{wp.period}</p>
                    <p className="text-body text-fg-muted pt-1">
                      {wp.bullets[0]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(wp.id);
                      setViewMode("map");
                    }}
                    className="inline-flex items-center justify-center h-8 rounded-md border border-btn-border bg-btn px-3 text-caption font-medium text-fg hover:bg-btn-hover transition-colors cursor-pointer"
                  >
                    Inspect Waypoint {wp.number} on Map →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
