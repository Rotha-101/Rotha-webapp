"use client";

import { useState } from "react";

type SketchStageId = "origin" | "research" | "active";
type ViewMode = "sketch" | "timeline";

type CareerStation = {
  readonly id: SketchStageId;
  readonly number: string;
  readonly stageTag: string;
  readonly period: string;
  readonly title: string;
  readonly organization: string;
  readonly bullets: readonly string[];
  readonly tags: readonly string[];
  readonly active?: boolean;
};

const STATIONS: readonly CareerStation[] = [
  {
    id: "origin",
    number: "01",
    stageTag: "01 • WHY? & CRAFT • Sunrise Institute",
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
  },
  {
    id: "research",
    number: "02",
    stageTag: "02 • BRAND & PIVOT • Ministry of Planning",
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
  },
  {
    id: "active",
    number: "03",
    stageTag: "03 • NETWORK & DEPLOY • SchneiTec (Active)",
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
    active: true,
  },
];

function joinClasses(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function CareerRoadmapMap() {
  const [viewMode, setViewMode] = useState<ViewMode>("sketch");
  const [selectedId, setSelectedId] = useState<SketchStageId>("active");
  const [hoveredId, setHoveredId] = useState<SketchStageId | null>(null);

  const focusedId = hoveredId ?? selectedId;
  const focusedStation =
    STATIONS.find((s) => s.id === focusedId) ?? STATIONS[STATIONS.length - 1];

  return (
    <div className="rounded-lg border border-line bg-canvas overflow-hidden shadow-xs">
      {/* Subtle Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas-subtle px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-fg">
            Career Strategy &amp; Milestone Flow
          </span>
          <span className="hidden sm:inline text-caption text-fg-muted">
            · Click any stage or milestone stamp to inspect experience details
          </span>
        </div>

        <div
          role="group"
          aria-label="Experience view mode"
          className="inline-flex items-center rounded-md border border-line bg-canvas p-0.5 gap-0.5"
        >
          <button
            type="button"
            onClick={() => setViewMode("sketch")}
            aria-pressed={viewMode === "sketch"}
            className={joinClasses(
              "inline-flex h-7 items-center rounded-sm px-3 text-caption font-medium transition-colors cursor-pointer",
              viewMode === "sketch"
                ? "bg-canvas-subtle text-fg border border-line-muted font-semibold"
                : "text-fg-muted hover:text-fg",
            )}
          >
            Sketch Flowchart
          </button>
          <button
            type="button"
            onClick={() => setViewMode("timeline")}
            aria-pressed={viewMode === "timeline"}
            className={joinClasses(
              "inline-flex h-7 items-center rounded-sm px-3 text-caption font-medium transition-colors cursor-pointer",
              viewMode === "timeline"
                ? "bg-canvas-subtle text-fg border border-line-muted font-semibold"
                : "text-fg-muted hover:text-fg",
            )}
          >
            Timeline Cards
          </button>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SKETCHBOARD FLOWCHART VIEW (100% Faithful Hand-Drawn Layout)      */}
      {/* ================================================================= */}
      {viewMode === "sketch" ? (
        <div className="flex flex-col">
          <div
            className="w-full overflow-x-auto px-2 py-4 sm:px-6 sm:py-6"
            style={{ backgroundColor: "var(--sketch-paper)" }}
          >
            <svg
              viewBox="0 0 1275 640"
              role="group"
              aria-label="Career journey sketch flowchart integrating Chea Rotha experience milestones: Sunrise Institute, Ministry of Planning, and SchneiTec"
              className="mx-auto w-full min-w-160 max-w-6xl select-none sketch-hand"
            >
              <defs>
                {/* Solid grey brush arrowhead */}
                <marker
                  id="sketch-brush-head"
                  viewBox="0 0 16 16"
                  refX="11"
                  refY="8"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto"
                >
                  <path
                    d="M 2 2.5 L 13.5 8 L 2 13.5 L 4.5 8 Z"
                    fill="var(--sketch-arrow)"
                  />
                </marker>

                {/* Thin ink dashed feedback arrowhead */}
                <marker
                  id="sketch-ink-head"
                  viewBox="0 0 14 14"
                  refX="10"
                  refY="7"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path
                    d="M 2 2 L 12 7 L 2 12"
                    fill="none"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>

              {/* --------------------------------------------------------- */}
              {/* BACKGROUND FLOW ARROWS & FEEDBACK LOOPS                   */}
              {/* --------------------------------------------------------- */}

              {/* START title (hollow block outline letters, top-left) */}
              <text
                x="44"
                y="74"
                fill="none"
                stroke="var(--sketch-outline)"
                strokeWidth="1.6"
                fontSize="42"
                fontWeight="700"
                letterSpacing="3"
              >
                START
              </text>

              {/* Dashed upper feedback arc: BACK TO STEP ONE, IF NEEDED */}
              <path
                d="M 335 330 C 315 245, 370 115, 224 100"
                fill="none"
                stroke="var(--sketch-ink)"
                strokeWidth="2.2"
                strokeDasharray="11 9"
                strokeLinecap="round"
                markerEnd="url(#sketch-ink-head)"
              />
              <path
                d="M 308 265 C 296 290, 294 318, 302 342"
                fill="none"
                stroke="var(--sketch-ink)"
                strokeWidth="2"
                strokeDasharray="9 8"
                strokeLinecap="round"
              />
              <text
                x="358"
                y="128"
                fill="var(--sketch-muted)"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="0.8"
              >
                BACK TO
              </text>
              <text
                x="358"
                y="150"
                fill="var(--sketch-muted)"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="0.8"
              >
                STEP ONE,
              </text>
              <text
                x="372"
                y="172"
                fill="var(--sketch-muted)"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="0.8"
              >
                IF NEEDED
              </text>

              {/* Short thick grey brush arrow: WHY? -> WHAT & HOW? */}
              <path
                d="M 122 212 Q 130 228 134 240"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Curved brush arrow: WHAT & HOW? -> STUDY / TRY */}
              <path
                d="M 244 338 L 282 338"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Curved brush arrow: TRY/STUDY -> BRAND/PIVOT */}
              <path
                d="M 436 334 Q 465 325 486 304"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Forked upper arrow: BRAND/PIVOT -> NETWORK */}
              <path
                d="M 650 302 Q 705 282 745 215"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="10"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Forked lower arrow: BRAND/PIVOT -> APPLY */}
              <path
                d="M 650 308 Q 718 338 740 422"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="10"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Tall straight down brush arrow: NETWORK -> APPLY */}
              <path
                d="M 832 232 L 832 392"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="11"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Top-right curved arrow: NETWORK -> NEW JOB (SOMETIMES) */}
              <path
                d="M 950 166 Q 992 186 994 228"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9.5"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />
              <text
                x="864"
                y="218"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="1"
              >
                SOMETIMES
              </text>

              {/* Bottom-right curved arrow: APPLY -> NEW JOB (USUALLY) */}
              <path
                d="M 898 484 Q 948 464 968 386"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9.5"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />
              <text
                x="892"
                y="422"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="1"
              >
                USUALLY
              </text>

              {/* Long bottom dashed arc: WHAT & HOW? -> APPLY (LESS STRATEGIC APPROACH) */}
              <path
                d="M 182 430 C 265 568, 575 568, 756 544"
                fill="none"
                stroke="var(--sketch-ink)"
                strokeWidth="2.3"
                strokeDasharray="13 10"
                strokeLinecap="round"
                markerEnd="url(#sketch-ink-head)"
              />
              <text
                x="230"
                y="546"
                fill="var(--sketch-muted)"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="0.8"
              >
                LESS
              </text>
              <text
                x="218"
                y="570"
                fill="var(--sketch-muted)"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="0.8"
              >
                STRATEGIC
              </text>
              <text
                x="220"
                y="594"
                fill="var(--sketch-muted)"
                fontSize="14.5"
                fontWeight="600"
                letterSpacing="0.8"
              >
                APPROACH
              </text>
              <path
                d="M 282 518 Q 285 496 294 484"
                fill="none"
                stroke="var(--sketch-outline)"
                strokeWidth="1.2"
              />

              {/* --------------------------------------------------------- */}
              {/* GROUP 1 (ORIGIN): WHY?, WHAT & HOW?, STUDY IT, TRY IT     */}
              {/* --------------------------------------------------------- */}
              <g
                className="sketch-node"
                data-active={focusedId === "origin"}
                role="button"
                tabIndex={0}
                aria-label="Inspect Waypoint 01: Origin foundation — Instructor at Sunrise Institute"
                onClick={() => setSelectedId("origin")}
                onMouseEnter={() => setHoveredId("origin")}
                onMouseLeave={() => setHoveredId(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId("origin");
                  }
                }}
              >
                {/* Transparent pointer hit-target so clicking anywhere in the stage or stamp works */}
                <rect
                  x="10"
                  y="10"
                  width="468"
                  height="482"
                  rx="16"
                  fill="transparent"
                  pointerEvents="all"
                />
                {/* Experience Stamp 01: Sunrise Institute */}
                <g transform="translate(234, 14)">
                  <path
                    d="M 2 52 Q -22 64 -44 92"
                    fill="none"
                    stroke="var(--sketch-outline)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {focusedId === "origin" && (
                    <rect
                      x="-4"
                      y="-4"
                      width="252"
                      height="88"
                      rx="11"
                      fill="none"
                      stroke="var(--sketch-teal-shade)"
                      strokeWidth="1.6"
                      strokeDasharray="5 4"
                    />
                  )}
                  <rect
                    x="0"
                    y="0"
                    width="244"
                    height="80"
                    rx="8"
                    fill="var(--sketch-wash-teal)"
                    stroke="var(--sketch-ink)"
                    strokeWidth={focusedId === "origin" ? 2.4 : 1.7}
                  />
                  <text
                    x="14"
                    y="22"
                    fill="var(--sketch-teal-shade)"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    01 · SUNRISE INSTITUTE
                  </text>
                  <text
                    x="14"
                    y="43"
                    fill="var(--sketch-ink)"
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    Instructor – Data Science
                  </text>
                  <text
                    x="14"
                    y="63"
                    fill="var(--sketch-muted)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Jan 2024 – Feb 2025 · ML &amp; EDA
                  </text>
                </g>
                {/* Puffy Cloud #1: WHY? */}
                <path
                  d="M 55 152
                     C 38 142, 42 114, 66 112
                     C 72 90, 108 86, 122 104
                     C 142 92, 174 104, 172 126
                     C 194 134, 192 168, 170 176
                     C 168 198, 134 206, 116 192
                     C 98 208, 64 202, 58 182
                     C 38 178, 38 158, 55 152 Z"
                  fill="var(--sketch-paper)"
                  stroke="var(--sketch-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <text
                  x="114"
                  y="156"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="24"
                  fontWeight="700"
                  letterSpacing="1.5"
                >
                  WHY?
                </text>

                {/* Puffy Cloud #2: WHAT & HOW? */}
                <path
                  d="M 88 332
                     C 66 320, 72 286, 98 284
                     C 108 260, 148 256, 162 276
                     C 186 262, 224 276, 222 302
                     C 246 314, 244 352, 218 362
                     C 216 388, 176 398, 156 380
                     C 136 400, 96 392, 90 368
                     C 68 362, 68 340, 88 332 Z"
                  fill="var(--sketch-paper)"
                  stroke="var(--sketch-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <text
                  x="156"
                  y="324"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="22"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  WHAT
                </text>
                <text
                  x="156"
                  y="354"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="22"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  &amp; HOW?
                </text>

                {/* Left Annotations: VISION & ACTION PLAN */}
                <text
                  x="12"
                  y="298"
                  fill="var(--sketch-muted)"
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  VISION
                </text>
                <path
                  d="M 60 303 Q 72 308 82 314"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.2"
                />
                <text
                  x="8"
                  y="352"
                  fill="var(--sketch-muted)"
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  ACTION
                </text>
                <text
                  x="14"
                  y="370"
                  fill="var(--sketch-muted)"
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  PLAN
                </text>
                <path
                  d="M 56 368 Q 68 366 76 360"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.2"
                />

                {/* Isometric Teal Book: STUDY IT */}
                <g transform="translate(328, 250)">
                  {/* Book spine / back teal top face */}
                  <polygon
                    points="26,2 98,30 62,56 -10,26"
                    fill="var(--sketch-teal)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Pages right edge */}
                  <polygon
                    points="98,30 98,42 62,68 62,56"
                    fill="var(--sketch-paper)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  {/* Bottom pages edge */}
                  <polygon
                    points="-10,26 62,56 62,68 -10,38"
                    fill="var(--sketch-paper)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  {/* Page divider lines */}
                  <line
                    x1="-5"
                    y1="32"
                    x2="58"
                    y2="60"
                    stroke="var(--sketch-muted)"
                    strokeWidth="1"
                  />
                  {/* Tilted cover label */}
                  <text
                    x="46"
                    y="24"
                    textAnchor="middle"
                    transform="rotate(21, 46, 24)"
                    fill="var(--sketch-ink)"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    STUDY
                  </text>
                  <text
                    x="41"
                    y="38"
                    textAnchor="middle"
                    transform="rotate(21, 41, 38)"
                    fill="var(--sketch-ink)"
                    fontSize="11.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    IT
                  </text>
                </g>

                {/* Diagonal Teal Hammer: TRY IT (IF POSSIBLE) */}
                <g transform="translate(316, 376)">
                  {/* Hammer handle */}
                  <polygon
                    points="4,86 44,12 52,16 12,90"
                    fill="var(--sketch-teal)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Hammer head */}
                  <path
                    d="M 28 2 L 66 20 L 60 30 L 42 22 L 24 14 Z"
                    fill="var(--sketch-teal-shade)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  <text
                    x="54"
                    y="62"
                    fill="var(--sketch-ink)"
                    fontSize="15.5"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    TRY
                  </text>
                  <text
                    x="56"
                    y="82"
                    fill="var(--sketch-ink)"
                    fontSize="15.5"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    IT
                  </text>
                  <text
                    x="32"
                    y="108"
                    fill="var(--sketch-muted)"
                    fontSize="13.5"
                    fontWeight="600"
                    letterSpacing="0.6"
                  >
                    (IF POSSIBLE)
                  </text>
                </g>
              </g>

              {/* --------------------------------------------------------- */}
              {/* GROUP 2 (RESEARCH): BRAND SHIELD & PIVOT                  */}
              {/* --------------------------------------------------------- */}
              <g
                className="sketch-node"
                data-active={focusedId === "research"}
                role="button"
                tabIndex={0}
                aria-label="Inspect Waypoint 02: Research authority — Associate Data Scientist at Ministry of Planning"
                onClick={() => setSelectedId("research")}
                onMouseEnter={() => setHoveredId("research")}
                onMouseLeave={() => setHoveredId(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId("research");
                  }
                }}
              >
                {/* Transparent pointer hit-target so clicking anywhere in stage 2 works */}
                <rect
                  x="392"
                  y="46"
                  width="352"
                  height="460"
                  rx="16"
                  fill="transparent"
                  pointerEvents="all"
                />
                {/* Experience Stamp 02: Ministry of Planning */}
                <g transform="translate(496, 52)">
                  <path
                    d="M 104 80 Q 98 118 88 154"
                    fill="none"
                    stroke="var(--sketch-outline)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {focusedId === "research" && (
                    <rect
                      x="-4"
                      y="-4"
                      width="256"
                      height="88"
                      rx="11"
                      fill="none"
                      stroke="var(--sketch-sky)"
                      strokeWidth="1.6"
                      strokeDasharray="5 4"
                    />
                  )}
                  <rect
                    x="0"
                    y="0"
                    width="248"
                    height="80"
                    rx="8"
                    fill="var(--sketch-wash-sky)"
                    stroke="var(--sketch-ink)"
                    strokeWidth={focusedId === "research" ? 2.4 : 1.7}
                  />
                  <text
                    x="14"
                    y="22"
                    fill="var(--sketch-sky)"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    02 · MINISTRY OF PLANNING
                  </text>
                  <text
                    x="14"
                    y="43"
                    fill="var(--sketch-ink)"
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    Associate Data Scientist
                  </text>
                  <text
                    x="14"
                    y="63"
                    fill="var(--sketch-muted)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Feb – Oct 2025 · XGBoost + LSTM
                  </text>
                </g>
                {/* INDUSTRY TERMINOLOGY pointer annotation */}
                <text
                  x="414"
                  y="236"
                  fill="var(--sketch-muted)"
                  fontSize="14.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  INDUSTRY
                </text>
                <text
                  x="394"
                  y="258"
                  fill="var(--sketch-muted)"
                  fontSize="14.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  TERMINOLOGY
                </text>
                <path
                  d="M 504 234 Q 518 228 532 232"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.3"
                />

                {/* Sky-Blue Triangular Shield Badge: BRAND */}
                <path
                  d="M 534 220 Q 576 214 618 220 L 614 268 Q 596 300 574 316 Q 550 298 538 268 Z"
                  fill="var(--sketch-sky)"
                  stroke="var(--sketch-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <text
                  x="576"
                  y="264"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="18"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  BRAND
                </text>

                {/* Twin Sky-Blue Circular Arrows: PIVOT */}
                <g transform="translate(576, 392)">
                  {/* Top curved clockwise arrow */}
                  <path
                    d="M -28 -18 A 32 32 0 0 1 28 -18 L 36 -24 L 34 -4 L 16 -8 L 22 -14 A 24 24 0 0 0 -22 -14 Z"
                    fill="var(--sketch-sky)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  {/* Bottom curved clockwise arrow */}
                  <path
                    d="M 28 18 A 32 32 0 0 1 -28 18 L -36 24 L -34 4 L -16 8 L -22 14 A 24 24 0 0 0 22 14 Z"
                    fill="var(--sketch-sky)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  <text
                    x="0"
                    y="5"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="14.5"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    PIVOT
                  </text>
                </g>

                {/* EXISTING "CAREER CAPITAL" caption */}
                <path
                  d="M 576 436 L 576 452"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.2"
                />
                <text
                  x="576"
                  y="474"
                  textAnchor="middle"
                  fill="var(--sketch-muted)"
                  fontSize="14.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  EXISTING
                </text>
                <text
                  x="576"
                  y="496"
                  textAnchor="middle"
                  fill="var(--sketch-muted)"
                  fontSize="14.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  &quot;CAREER CAPITAL&quot;
                </text>
              </g>

              {/* --------------------------------------------------------- */}
              {/* GROUP 3 (ACTIVE ROLE): NETWORK, APPLY, NEW JOB TROPHY     */}
              {/* --------------------------------------------------------- */}
              <g
                className="sketch-node"
                data-active={focusedId === "active"}
                role="button"
                tabIndex={0}
                aria-label="Inspect Waypoint 03: Active Station — BESS Data / Systems Engineer at SchneiTec"
                onClick={() => setSelectedId("active")}
                onMouseEnter={() => setHoveredId("active")}
                onMouseLeave={() => setHoveredId(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId("active");
                  }
                }}
              >
                {/* Transparent pointer hit-target so clicking anywhere in stage 3 works */}
                <rect
                  x="734"
                  y="38"
                  width="532"
                  height="532"
                  rx="16"
                  fill="transparent"
                  pointerEvents="all"
                />
                {/* NETWORK label & Coral-Red Hub-and-Spoke Graph */}
                <text
                  x="832"
                  y="62"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="20"
                  fontWeight="700"
                  letterSpacing="1.4"
                >
                  NETWORK
                </text>

                {/* Hub & Spoke edges */}
                <g stroke="var(--sketch-ink)" strokeWidth="2.1" strokeLinecap="round">
                  <line x1="824" y1="142" x2="778" y2="96" />
                  <line x1="824" y1="142" x2="758" y2="128" />
                  <line x1="824" y1="142" x2="742" y2="162" />
                  <line x1="824" y1="142" x2="808" y2="192" />
                  <line x1="824" y1="142" x2="862" y2="178" />
                  <line x1="824" y1="142" x2="848" y2="94" />
                  <line x1="848" y1="94" x2="876" y2="112" />
                  <line x1="876" y1="112" x2="896" y2="92" />
                  <line x1="876" y1="112" x2="914" y2="108" />
                </g>

                {/* Coral graph nodes */}
                <g fill="var(--sketch-coral)" stroke="var(--sketch-ink)" strokeWidth="1.9">
                  <circle cx="824" cy="142" r="10" />
                  <circle cx="778" cy="96" r="4.5" />
                  <circle cx="758" cy="128" r="4.5" />
                  <circle cx="742" cy="162" r="4" />
                  <circle cx="808" cy="192" r="4.5" />
                  <circle cx="862" cy="178" r="4.5" />
                  <circle cx="848" cy="94" r="4.5" />
                  <circle cx="876" cy="112" r="4.5" />
                  <circle cx="896" cy="92" r="4" />
                  <circle cx="914" cy="108" r="4" />
                </g>

                {/* DIRECT & EXTENDED pointer labels */}
                <text
                  x="888"
                  y="144"
                  fill="var(--sketch-muted)"
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  DIRECT
                </text>
                <path
                  d="M 885 138 Q 872 132 866 122"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.1"
                />
                <text
                  x="934"
                  y="112"
                  fill="var(--sketch-muted)"
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  EXTENDED
                </text>
                <line
                  x1="920"
                  y1="108"
                  x2="930"
                  y2="108"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.1"
                />

                {/* APPLY Sheet Document */}
                <g transform="translate(778, 412)">
                  <rect
                    x="0"
                    y="0"
                    width="108"
                    height="148"
                    rx="3"
                    fill="var(--sketch-paper)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.4"
                  />
                  <text
                    x="54"
                    y="34"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="20"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    APPLY
                  </text>
                  <g stroke="var(--sketch-ink)" strokeWidth="2.4" strokeLinecap="round">
                    <line x1="16" y1="60" x2="36" y2="60" />
                    <line x1="48" y1="60" x2="92" y2="60" />
                    <line x1="16" y1="74" x2="26" y2="74" />
                    <line x1="36" y1="74" x2="54" y2="74" />
                    <line x1="66" y1="74" x2="92" y2="74" />
                    <line x1="16" y1="88" x2="88" y2="88" />
                    <line x1="16" y1="102" x2="52" y2="102" />
                    <line x1="64" y1="102" x2="92" y2="102" />
                    <line x1="16" y1="114" x2="48" y2="114" />
                    <line x1="16" y1="126" x2="72" y2="126" />
                  </g>
                </g>

                {/* Gold Trophy Cup: NEW JOB */}
                <g transform="translate(958, 250)">
                  {/* Left & right trophy handles */}
                  <path
                    d="M 14 20 C -4 20, -4 52, 18 52"
                    fill="none"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M 12 24 C 0 24, 0 48, 17 48"
                    fill="none"
                    stroke="var(--sketch-gold)"
                    strokeWidth="5"
                  />
                  <path
                    d="M 14 20 C -4 20, -4 52, 18 52"
                    fill="none"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.2"
                  />

                  <path
                    d="M 86 20 C 104 20, 104 52, 82 52"
                    fill="none"
                    stroke="var(--sketch-gold)"
                    strokeWidth="5"
                  />
                  <path
                    d="M 86 20 C 104 20, 104 52, 82 52"
                    fill="none"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.2"
                  />

                  {/* Trophy cup body */}
                  <path
                    d="M 14 6 L 86 6 L 80 56 Q 74 74 50 76 Q 26 74 20 56 Z"
                    fill="var(--sketch-gold)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  {/* Trophy stem & base */}
                  <path
                    d="M 43 75 L 57 75 L 59 98 L 76 106 L 76 116 L 24 116 L 24 106 L 41 98 Z"
                    fill="var(--sketch-gold)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <text
                    x="50"
                    y="30"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="16"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    NEW
                  </text>
                  <text
                    x="50"
                    y="52"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="16"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    JOB
                  </text>
                </g>

                {/* Experience Stamp 03: SchneiTec (Active Role) */}
                <g transform="translate(1018, 434)">
                  <path
                    d="M 52 0 Q 34 -28 24 -60"
                    fill="none"
                    stroke="var(--sketch-outline)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {focusedId === "active" && (
                    <rect
                      x="-4"
                      y="-4"
                      width="248"
                      height="90"
                      rx="11"
                      fill="none"
                      stroke="var(--sketch-active)"
                      strokeWidth="1.6"
                      strokeDasharray="5 4"
                    />
                  )}
                  <rect
                    x="0"
                    y="0"
                    width="240"
                    height="82"
                    rx="8"
                    fill="var(--sketch-wash-gold)"
                    stroke="var(--sketch-ink)"
                    strokeWidth={focusedId === "active" ? 2.4 : 1.7}
                  />
                  <circle cx="16" cy="18" r="4.5" fill="var(--sketch-active)" />
                  <text
                    x="27"
                    y="22"
                    fill="var(--sketch-active)"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    03 · SCHNEITEC (ACTIVE)
                  </text>
                  <text
                    x="14"
                    y="43"
                    fill="var(--sketch-ink)"
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    BESS Data / Systems Eng.
                  </text>
                  <text
                    x="14"
                    y="64"
                    fill="var(--sketch-muted)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Dec 2025 – Present · SCADA / SOC
                  </text>
                </g>
              </g>
            </svg>
          </div>

          {/* Synchronized Career Station Selector & Focused Card Details */}
          <div className="border-t border-line bg-canvas-subtle p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Career journey stations"
                className="flex flex-wrap items-center gap-2"
              >
                {STATIONS.map((station) => {
                  const isCurrent = focusedStation.id === station.id;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setSelectedId(station.id)}
                      className={joinClasses(
                        "inline-flex h-8 items-center gap-2 rounded-md border px-3 text-caption font-medium transition-colors cursor-pointer",
                        isCurrent
                          ? "border-accent-emphasis bg-accent-subtle text-accent font-semibold"
                          : "border-line bg-canvas text-fg-muted hover:border-line-strong hover:text-fg",
                      )}
                    >
                      <span className="font-mono">{station.number}</span>
                      <span>{station.organization.split("·")[0].trim()}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-caption font-mono text-fg-muted">
                {focusedStation.period}
              </span>
            </div>

            <div className="rounded-lg border border-line bg-canvas p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                    {focusedStation.stageTag}
                  </span>
                  {focusedStation.active ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-success-muted bg-success-subtle px-2.5 py-0.5 text-caption font-semibold text-success">
                      <span className="size-2 rounded-full bg-success" />
                      Active Role
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-0.5">
                <h3 className="text-title-md font-semibold text-fg">
                  {focusedStation.title}
                </h3>
                <p className="text-body text-fg-muted">
                  {focusedStation.organization}
                </p>
              </div>

              <ul role="list" className="flex flex-col gap-1.5 pt-1">
                {focusedStation.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-emphasis"
                    />
                    <span className="text-body text-fg leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <ul
                role="list"
                className="flex flex-wrap gap-1.5 pt-3 border-t border-line-muted"
              >
                {focusedStation.tags.map((tag) => (
                  <li key={tag}>
                    <span className="inline-flex items-center h-6 px-2.5 rounded-md border border-line bg-canvas-subtle font-mono text-caption font-medium text-fg-muted">
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {/* ================================================================= */}
      {/* TIMELINE VIEW (Full Stacked Milestones)                           */}
      {/* ================================================================= */}
      {viewMode === "timeline" ? (
        <div className="p-4 sm:p-8 bg-canvas-subtle">
          <ol
            role="list"
            className="relative mx-auto max-w-4xl flex flex-col gap-6 pl-8 sm:pl-10"
          >
            <div
              aria-hidden="true"
              className="absolute left-3.5 sm:left-4 top-6 bottom-6 w-0.5 bg-line-strong"
            />
            {STATIONS.map((station) => {
              const isSelected = selectedId === station.id;
              return (
                <li key={station.id} className="relative">
                  <button
                    type="button"
                    aria-label={`Select station ${station.number}: ${station.title}`}
                    onClick={() => setSelectedId(station.id)}
                    className={joinClasses(
                      "absolute -left-8 sm:-left-10 top-6 flex size-7 sm:size-8 items-center justify-center rounded-full border text-caption font-bold transition-transform cursor-pointer",
                      station.active
                        ? "bg-success-subtle border-success-muted text-success"
                        : "bg-canvas border-line-strong text-fg",
                      isSelected ? "scale-110" : "",
                    )}
                  >
                    {station.number}
                  </button>

                  <article className="flex flex-col gap-3 rounded-lg border border-line bg-canvas p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-line-muted">
                      <span className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                        {station.stageTag}
                      </span>
                      <span className="text-caption font-mono text-fg-muted">
                        {station.period}
                      </span>
                    </div>
                    <h3 className="text-title-md font-semibold text-fg">
                      {station.title}
                    </h3>
                    <p className="text-body text-fg-muted">
                      {station.organization}
                    </p>
                    <ul role="list" className="flex flex-col gap-1.5 pt-1">
                      {station.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle"
                          />
                          <span className="text-body text-fg">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <ul role="list" className="flex flex-wrap gap-1.5 pt-3 border-t border-line-muted">
                      {station.tags.map((tag) => (
                        <li key={tag}>
                          <span className="inline-flex items-center h-6 px-2.5 rounded-md border border-line bg-canvas-subtle font-mono text-caption text-fg-muted">
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
