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
  readonly learned: string;
  readonly achieved: string;
  readonly bullets: readonly string[];
  readonly tags: readonly string[];
  readonly active?: boolean;
};

const STATIONS: readonly CareerStation[] = [
  {
    id: "origin",
    number: "01",
    stageTag: "01 • LEARNED & TAUGHT • Sunrise Institute",
    period: "Jan 2024 – Feb 2025 · 1 yr 2 mos",
    title: "Instructor – Data Science",
    organization: "Sunrise Institute · Data & Tech Academy",
    learned:
      "Translated Applied Mathematics & Statistics (ITC) into practical ML pedagogy, exploratory analysis, and structured technical mentorship.",
    achieved:
      "Mentored cohorts of future data analysts through capstone ML models, Power BI dashboards, and production Python workflows.",
    bullets: [
      "Taught exploratory data analysis (EDA), statistics, machine learning, forecasting, and visualization using Python and Power BI.",
      "Guided students in building dashboards, performing analytical modeling, and deriving actionable insights from real-world datasets.",
      "Designed hands-on exercises and mini-projects to strengthen analytical problem-solving and production coding skills.",
    ],
    tags: [
      "Data Science",
      "Machine Learning",
      "Python",
      "Power BI",
      "Mentorship",
      "Curriculum Design",
    ],
  },
  {
    id: "research",
    number: "02",
    stageTag: "02 • LAST WORKSPACE · BUILT & SCALED • Ministry of Planning",
    period: "Feb 2025 – Oct 2025 · 9 mos",
    title: "Associate Data Scientist",
    organization: "Ministry of Planning, Cambodia · Government",
    learned:
      "Deepened econometric time-series rigor—stationarity testing, feature engineering on national indicators, and hybrid ML/statistical ensembling.",
    achieved:
      "Improved national economic & inflation projection accuracy with an end-to-end XGBoost + LSTM + SARIMAX pipeline and policy dashboards.",
    bullets: [
      "Developed a hybrid inflation forecasting model (XGBoost + LSTM + SARIMAX), improving accuracy of national economic projections.",
      "Engineered end-to-end data pipelines for macroeconomic indicators, including statistical cleaning, feature engineering, and stationarity testing.",
      "Analyzed global commodities & domestic drivers, producing interactive dashboards and reports for national economic planning.",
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
    stageTag: "03 • CURRENT & ACHIEVED • SchneiTec (Active)",
    period: "Dec 2025 – Present · 1 yr 1 mo",
    title: "BESS Data / Systems Engineer",
    organization: "SchneiTec · Energy Storage Engineering · Phnom Penh",
    learned:
      "Mastered utility-scale grid telemetry, SCADA/EMS real-time signal correlation, and battery State of Charge (SOC) dispatch optimization.",
    achieved:
      "Built live monitoring dashboards & anomaly/fluctuation detection correlating plant frequency with NCC dispatch commands.",
    bullets: [
      "Analyze high-frequency time-series telemetry (Active Power, Frequency, SOC, Voltage, Reactive Power) from EMS and SCADA platforms.",
      "Build and maintain interactive dashboards for real-time monitoring of grid and plant performance, correlating frequency with dispatch behavior.",
      "Monitor battery State of Charge (SOC), optimize charge/discharge cycles, and detect power fluctuations and system faults.",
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

              {/* MY PATH title (hollow block outline letters, top-left) */}
              <text
                x="34"
                y="70"
                fill="none"
                stroke="var(--sketch-outline)"
                strokeWidth="1.6"
                fontSize="31"
                fontWeight="700"
                letterSpacing="2"
              >
                MY PATH
              </text>

              {/* Dashed upper feedback arc: REFINED STATS & THEORY */}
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
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.8"
              >
                REFINED
              </text>
              <text
                x="358"
                y="150"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.8"
              >
                STATS &amp;
              </text>
              <text
                x="372"
                y="172"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.8"
              >
                THEORY
              </text>

              {/* Short thick grey brush arrow: LEARNED MATH & ML -> WHAT I DID & TAUGHT */}
              <path
                d="M 122 212 Q 130 228 134 240"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Curved brush arrow: WHAT I DID -> COURSE LABS / BUILT MODELS */}
              <path
                d="M 248 338 L 284 338"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Curved brush arrow: COURSE LABS -> HYBRID MODELS / TIME SERIES */}
              <path
                d="M 436 334 Q 465 325 486 304"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Forked upper arrow: HYBRID MODELS -> SCADA & EMS */}
              <path
                d="M 650 302 Q 705 282 745 215"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="10"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Forked lower arrow: HYBRID MODELS -> ACHIEVED sheet */}
              <path
                d="M 650 308 Q 704 338 726 420"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="10"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Tall straight down brush arrow: SCADA & EMS -> ACHIEVED */}
              <path
                d="M 824 232 L 824 384"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="11"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />

              {/* Top-right curved arrow: SCADA & EMS -> BESS ENG. (REAL-TIME) */}
              <path
                d="M 950 166 Q 992 186 994 228"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9.5"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />
              <text
                x="874"
                y="218"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="1"
              >
                REAL-TIME
              </text>

              {/* Bottom-right curved arrow: ACHIEVED -> BESS ENG. (SCALED) */}
              <path
                d="M 918 504 Q 974 484 990 394"
                fill="none"
                stroke="var(--sketch-arrow)"
                strokeWidth="9.5"
                strokeLinecap="round"
                markerEnd="url(#sketch-brush-head)"
              />
              <text
                x="914"
                y="450"
                fill="var(--sketch-muted)"
                fontSize="11.5"
                fontWeight="600"
                letterSpacing="0.7"
              >
                SCALED
              </text>

              {/* Long bottom dashed arc: WHAT I DID -> ACHIEVED (HANDS-ON SYSTEMS SHIPPED) */}
              <path
                d="M 182 430 C 265 568, 560 568, 726 544"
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
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.8"
              >
                HANDS-ON
              </text>
              <text
                x="218"
                y="570"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.8"
              >
                SYSTEMS
              </text>
              <text
                x="224"
                y="594"
                fill="var(--sketch-muted)"
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.8"
              >
                SHIPPED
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
                <g transform="translate(248, 14)">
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
                {/* Puffy Cloud #1: LEARNED MATH & ML */}
                <path
                  d="M 52 152
                     C 32 142, 38 112, 66 110
                     C 74 88, 114 84, 128 102
                     C 150 90, 184 102, 182 126
                     C 206 134, 204 168, 180 176
                     C 178 198, 140 206, 120 192
                     C 100 208, 62 202, 56 182
                     C 34 178, 34 158, 52 152 Z"
                  fill="var(--sketch-paper)"
                  stroke="var(--sketch-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <text
                  x="118"
                  y="144"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="15.5"
                  fontWeight="700"
                  letterSpacing="1"
                >
                  LEARNED
                </text>
                <text
                  x="118"
                  y="168"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="15.5"
                  fontWeight="700"
                  letterSpacing="0.8"
                >
                  MATH &amp; ML
                </text>

                {/* Puffy Cloud #2: WHAT I DID & TAUGHT */}
                <path
                  d="M 88 332
                     C 66 320, 72 286, 98 284
                     C 108 260, 148 256, 162 276
                     C 186 262, 228 276, 226 302
                     C 250 314, 248 352, 222 362
                     C 220 388, 180 398, 160 380
                     C 138 400, 96 392, 90 368
                     C 68 362, 68 340, 88 332 Z"
                  fill="var(--sketch-paper)"
                  stroke="var(--sketch-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <text
                  x="159"
                  y="324"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="16"
                  fontWeight="700"
                  letterSpacing="0.8"
                >
                  WHAT I DID
                </text>
                <text
                  x="159"
                  y="350"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="16"
                  fontWeight="700"
                  letterSpacing="0.8"
                >
                  &amp; TAUGHT
                </text>

                {/* Left Annotations: TAUGHT PYTHON & MENTORED ANALYSTS */}
                <text
                  x="8"
                  y="282"
                  fill="var(--sketch-muted)"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="0.5"
                >
                  TAUGHT
                </text>
                <text
                  x="6"
                  y="298"
                  fill="var(--sketch-muted)"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="0.5"
                >
                  PYTHON
                </text>
                <path
                  d="M 60 301 Q 70 307 79 313"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.2"
                />
                <text
                  x="2"
                  y="356"
                  fill="var(--sketch-muted)"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="0.4"
                >
                  MENTORED
                </text>
                <text
                  x="4"
                  y="372"
                  fill="var(--sketch-muted)"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="0.4"
                >
                  ANALYSTS
                </text>
                <path
                  d="M 62 372 Q 71 368 78 361"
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
                    fontSize="10.5"
                    fontWeight="700"
                    letterSpacing="0.6"
                  >
                    COURSE
                  </text>
                  <text
                    x="41"
                    y="38"
                    textAnchor="middle"
                    transform="rotate(21, 41, 38)"
                    fill="var(--sketch-ink)"
                    fontSize="10.5"
                    fontWeight="700"
                    letterSpacing="0.6"
                  >
                    LABS
                  </text>
                </g>

                {/* Diagonal Teal Hammer: BUILT MODELS */}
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
                    fontSize="15"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    BUILT
                  </text>
                  <text
                    x="54"
                    y="82"
                    fill="var(--sketch-ink)"
                    fontSize="15"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    MODELS
                  </text>
                  <text
                    x="32"
                    y="108"
                    fill="var(--sketch-muted)"
                    fontSize="13"
                    fontWeight="600"
                    letterSpacing="0.6"
                  >
                    (EDA &amp; BI)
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
                {/* NATIONAL FORECASTS pointer annotation */}
                <text
                  x="414"
                  y="236"
                  fill="var(--sketch-muted)"
                  fontSize="14"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  NATIONAL
                </text>
                <text
                  x="398"
                  y="258"
                  fill="var(--sketch-muted)"
                  fontSize="14"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  FORECASTS
                </text>
                <path
                  d="M 504 234 Q 518 228 532 232"
                  fill="none"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.3"
                />

                {/* Sky-Blue Triangular Shield Badge: HYBRID MODELS */}
                <path
                  d="M 534 220 Q 576 214 618 220 L 614 268 Q 596 300 574 316 Q 550 298 538 268 Z"
                  fill="var(--sketch-sky)"
                  stroke="var(--sketch-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <text
                  x="576"
                  y="252"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="13.5"
                  fontWeight="700"
                  letterSpacing="0.7"
                >
                  HYBRID
                </text>
                <text
                  x="576"
                  y="270"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="0.7"
                >
                  MODELS
                </text>

                {/* Twin Sky-Blue Circular Arrows: TIME SERIES */}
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
                    y="-1"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="10.5"
                    fontWeight="700"
                    letterSpacing="0.6"
                  >
                    TIME
                  </text>
                  <text
                    x="0"
                    y="12"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.6"
                  >
                    SERIES
                  </text>
                </g>

                {/* GOVT PIPELINES "SARIMAX + LSTM" caption */}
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
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  GOVT PIPELINES
                </text>
                <text
                  x="576"
                  y="496"
                  textAnchor="middle"
                  fill="var(--sketch-muted)"
                  fontSize="13.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  &quot;SARIMAX + LSTM&quot;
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
                {/* SCADA & EMS label & Coral-Red Hub-and-Spoke Graph */}
                <text
                  x="832"
                  y="62"
                  textAnchor="middle"
                  fill="var(--sketch-ink)"
                  fontSize="19"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  SCADA &amp; EMS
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

                {/* ACTIVE MW & SOC / GRID pointer labels */}
                <text
                  x="888"
                  y="144"
                  fill="var(--sketch-muted)"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="0.7"
                >
                  ACTIVE MW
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
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="0.7"
                >
                  SOC / GRID
                </text>
                <line
                  x1="920"
                  y1="108"
                  x2="930"
                  y2="108"
                  stroke="var(--sketch-outline)"
                  strokeWidth="1.1"
                />

                {/* ACHIEVED Sheet Document (Expanded Real Workspace Deliverables) */}
                <g transform="translate(736, 396)">
                  <rect
                    x="0"
                    y="0"
                    width="174"
                    height="172"
                    rx="4"
                    fill="var(--sketch-paper)"
                    stroke="var(--sketch-ink)"
                    strokeWidth="2.4"
                  />
                  <text
                    x="87"
                    y="30"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="18"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    ACHIEVED
                  </text>
                  <line
                    x1="18"
                    y1="42"
                    x2="156"
                    y2="42"
                    stroke="var(--sketch-outline)"
                    strokeWidth="1.3"
                  />
                  <text x="14" y="65" fill="var(--sketch-ink)" fontSize="11.5" fontWeight="600">
                    • 100+ ML Analysts
                  </text>
                  <text x="14" y="88" fill="var(--sketch-ink)" fontSize="11.5" fontWeight="600">
                    • Gov Inflation ML
                  </text>
                  <text x="14" y="111" fill="var(--sketch-ink)" fontSize="11.5" fontWeight="600">
                    • Live BESS SCADA
                  </text>
                  <text x="14" y="134" fill="var(--sketch-ink)" fontSize="11.5" fontWeight="600">
                    • SOC &amp; Grid Alerts
                  </text>
                  <text x="14" y="157" fill="var(--sketch-ink)" fontSize="11.5" fontWeight="600">
                    • Python Pipelines
                  </text>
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
                    fontSize="15"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    BESS
                  </text>
                  <text
                    x="50"
                    y="52"
                    textAnchor="middle"
                    fill="var(--sketch-ink)"
                    fontSize="15"
                    fontWeight="700"
                    letterSpacing="1"
                  >
                    ENG.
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

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-md border border-line-muted bg-canvas-subtle px-3.5 py-2.5">
                  <div className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                    What I Learned
                  </div>
                  <p className="mt-1 text-caption text-fg leading-relaxed">
                    {focusedStation.learned}
                  </p>
                </div>
                <div className="rounded-md border border-line-muted bg-canvas-subtle px-3.5 py-2.5">
                  <div className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                    Key Achieved Outcome
                  </div>
                  <p className="mt-1 text-caption text-fg leading-relaxed">
                    {focusedStation.achieved}
                  </p>
                </div>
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
                    <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                      <div className="rounded-md border border-line-muted bg-canvas-subtle px-3 py-2">
                        <div className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                          What I Learned
                        </div>
                        <p className="mt-0.5 text-caption text-fg leading-relaxed">
                          {station.learned}
                        </p>
                      </div>
                      <div className="rounded-md border border-line-muted bg-canvas-subtle px-3 py-2">
                        <div className="text-caption font-semibold uppercase tracking-wider text-fg-muted">
                          Key Achieved Outcome
                        </div>
                        <p className="mt-0.5 text-caption text-fg leading-relaxed">
                          {station.achieved}
                        </p>
                      </div>
                    </div>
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
