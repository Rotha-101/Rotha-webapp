"use client";

import { useEffect, useState } from "react";
import {
  AlertIcon,
  AppsIcon,
  BookIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CommentIcon,
  DownloadIcon,
  FileIcon,
  MoonIcon,
  NumberIcon,
  PackageIcon,
  PulseIcon,
  ScreenFullIcon,
  ScreenNormalIcon,
  ShieldCheckIcon,
  SparkleFillIcon,
  SunIcon,
  ToolsIcon,
  TrophyIcon,
  WorkflowIcon,
  ZapIcon,
} from "@primer/octicons-react";

import { cn } from "@/lib/cn";

export interface SlideTopic {
  id: number;
  navLabel: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  rightSub: string;
}

const SLIDE_TOPICS: SlideTopic[] = [
  {
    id: 1,
    navLabel: "Overview",
    category: "EXECUTIVE SUMMARY",
    title: "01. Why We Built This",
    subtitle: "2,160+ MWh National Grid Fleet Unified Governance",
    summary:
      "Cambodia's largest utility-scale battery energy storage network required moving from fragmented local logbooks to unified national digital dispatch and asset intelligence.",
    rightSub: "2,160+ MWh national grid fleet",
  },
  {
    id: 2,
    navLabel: "Life Before",
    category: "HISTORICAL BASELINE",
    title: "02. Life Before This System",
    subtitle: "Excel & Telegram Chat Chaos Across Shift Operations",
    summary:
      "Before this system, how did our team work? We relied on disconnected Excel files, messy Telegram chat groups, and physical paper books. It caused communication delays, lost battery alarms, and human errors.",
    rightSub: "Excel & Telegram chat chaos",
  },
  {
    id: 3,
    navLabel: "Why We Need It",
    category: "STRATEGIC NECESSITY",
    title: "03. Why We Need It",
    subtitle: "Battery Protection, Thermal Runaway Prevention & Zero Grid Fines",
    summary:
      "Multi-million dollar battery assets face catastrophic thermal degradation without continuous telemetry. Zero deviation tolerance from EDC demands instant automated dispatch calculations.",
    rightSub: "Battery protection & zero fines",
  },
  {
    id: 4,
    navLabel: "4 Offices",
    category: "DIVISION STRUCTURE",
    title: "04. Division Architecture: 4 Connected Offices",
    subtitle: "SchneiTec ESS: OPS, CMO, GAO, PAC Digital Synergy Loop",
    summary:
      "Four operating offices function as a synchronized digital flywheel: real-time dispatch, technical maintenance, logistics supply chain, and executive intelligence.",
    rightSub: "Who uses what and why",
  },
  {
    id: 5,
    navLabel: "OPS (Control)",
    category: "OFFICE DEEP DIVE · 01",
    title: "05. OPS: 24/7 Grid Control Room",
    subtitle: "Sub-Second Telemetry & Zero-Deviation Power Dispatch",
    summary:
      "Continuous 3-shift operational telemetry managing active/reactive power dispatch across 6 high-voltage substations with automated Delta=0 mathematical balancing.",
    rightSub: "24/7 telemetry & power dispatch",
  },
  {
    id: 6,
    navLabel: "CMO (Repairs)",
    category: "OFFICE DEEP DIVE · 02",
    title: "06. CMO: Central Maintenance Clearinghouse",
    subtitle: "Inverter Trips, Thermal Hotspot Scans & Root Cause Trees",
    summary:
      "3-stage lifecycle tracking from open incident alarm to verified resolution, integrating infrared drone thermography scans and fault tree analysis.",
    rightSub: "Inverter trips & thermal scans",
  },
  {
    id: 7,
    navLabel: "GAO (Warehouse)",
    category: "OFFICE DEEP DIVE · 03",
    title: "07. GAO: General Affairs & Supply Chain",
    subtitle: "Spare Parts Inventory, Digital A4 Workflows & Vehicle Fleet",
    summary:
      "Automated bill-of-quantities (BOQ) verification, multi-plant spare battery cell inventories, and field vehicle deployment tracking without paper delays.",
    rightSub: "Spare parts & paperless A4",
  },
  {
    id: 8,
    navLabel: "PAC (CEO Brief)",
    category: "OFFICE DEEP DIVE · 04",
    title: "08. PAC: Performance & Compliance",
    subtitle: "CEO 7:00 AM Daily Intel Brief & Battery Health Modeling",
    summary:
      "Automated executive daily intelligence brief synthesized before 7:00 AM, tracking 99.8% contractual grid availability and battery State-of-Health degradation.",
    rightSub: "CEO 7:00 AM daily sync",
  },
  {
    id: 9,
    navLabel: "Delivered Wins",
    category: "DELIVERED WINS",
    title: "09. What We Have Done",
    subtitle: "80% Faster Handovers, 0 Dispatch Errors & 100% Paperless",
    summary:
      "Measurable operational transformation replacing 100+ physical binders with real-time digital governance and verified zero-penalty grid dispatch.",
    rightSub: "80% faster handovers & 0 errors",
  },
  {
    id: 10,
    navLabel: "2027 Roadmap",
    category: "FUTURE HORIZON",
    title: "10. 2027 Roadmap",
    subtitle: "AI Degradation Predictor & Substation Mobile Field Companion",
    summary:
      "Next generation energy storage intelligence: deep learning cell degradation forecasting, autonomous drone thermal scanning, and automated EDC frequency bidding.",
    rightSub: "AI predictor & mobile companion",
  },
];

export function SntPresentationDeck() {
  const [currentSlide, setCurrentSlide] = useState(2); // Start on Slide 2 as in screenshot
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setCurrentSlide((prev) => (prev < 10 ? prev + 1 : 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setCurrentSlide((prev) => (prev > 1 ? prev - 1 : 10));
      } else if (e.key >= "1" && e.key <= "9") {
        setCurrentSlide(Number.parseInt(e.key, 10));
      } else if (e.key === "0") {
        setCurrentSlide(10);
      } else if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  const activeTopic = SLIDE_TOPICS[currentSlide - 1] ?? SLIDE_TOPICS[0];

  function handleExportPdf() {
    window.print();
  }

  return (
    <div
      className={cn(
        "w-full transition-all duration-300 font-sans",
        isFullscreen
          ? "fixed inset-0 z-50 bg-canvas-inset p-2 sm:p-6 flex flex-col justify-center items-center overflow-y-auto"
          : "relative rounded-lg overflow-hidden shadow-sm border border-line bg-canvas-inset"
      )}
    >
      {/* Branding Header Bar */}
      <div className="w-full bg-slate-950 px-5 py-3 border-b border-slate-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-xs">
            SNT
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100 tracking-wide">
                Helvetica Neue · SNT ESS
              </span>
              <span className="rounded bg-blue-900/60 text-blue-300 px-1.5 py-0.5 text-xs font-semibold border border-blue-700/50">
                v2.0 Executive Edition
              </span>
            </div>
            <p className="text-slate-400 text-xs hidden sm:block">
              Clear, simple executive briefing for leadership & operations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Color Indicators matching screenshot */}
          <div className="hidden md:flex items-center gap-1.5 mr-2">
            <span className="h-3 w-6 rounded-sm bg-blue-600 inline-block" />
            <span className="h-3 w-6 rounded-sm bg-slate-900 inline-block border border-slate-700" />
            <span className="h-3 w-6 rounded-sm bg-white inline-block" />
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Slide Deck"}
          >
            {isFullscreen ? <ScreenNormalIcon className="h-4 w-4" /> : <ScreenFullIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main Presentation Body: 3 Columns (Left Nav, Center Slide Canvas, Right Topic Index) */}
      <div className="flex flex-col lg:flex-row w-full min-h-160">
        {/* Left Sidebar Navigation */}
        <aside className="w-full lg:w-56 shrink-0 bg-slate-950 border-r border-slate-800/80 p-3.5 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center justify-between px-2 pb-2 text-slate-400 border-b border-slate-800/60 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Navigation
              </span>
              <span className="text-xs font-mono font-medium text-slate-400">
                10 Slides
              </span>
            </div>

            {/* Quick Slide Navigation Links */}
            <nav className="space-y-1">
              {SLIDE_TOPICS.map((topic) => {
                const isActive = topic.id === currentSlide;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setCurrentSlide(topic.id)}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between group",
                      isActive
                        ? "bg-white text-slate-950 font-bold shadow-md"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                    )}
                  >
                    <span className="flex items-center gap-2 truncate">
                      {topic.id === 1 && <AppsIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 2 && <FileIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 3 && <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 4 && <WorkflowIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 5 && <PulseIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 6 && <ToolsIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 7 && <PackageIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 8 && <TrophyIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 9 && <ZapIcon className="h-3.5 w-3.5 shrink-0" />}
                      {topic.id === 10 && <SparkleFillIcon className="h-3.5 w-3.5 shrink-0" />}
                      <span className="truncate">{topic.navLabel}</span>
                    </span>
                    <span
                      className={cn(
                        "text-xs font-mono rounded px-1.5 py-0.2",
                        isActive
                          ? "bg-slate-200 text-slate-900"
                          : "text-slate-400 group-hover:text-slate-300"
                      )}
                    >
                      {String(topic.id).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Left Sidebar Bottom Actions */}
          <div className="pt-4 border-t border-slate-800/80 mt-4 space-y-2">
            <button
              type="button"
              onClick={handleExportPdf}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-3 text-xs transition-colors shadow-sm"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              <span>Export PDF Slide</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-medium py-2 px-3 text-xs transition-colors border border-slate-800"
            >
              {isDarkMode ? <SunIcon className="h-3.5 w-3.5 text-amber-400" /> : <MoonIcon className="h-3.5 w-3.5 text-blue-400" />}
              <span>{isDarkMode ? "Light Mode" : "Dark Theme"}</span>
            </button>
          </div>
        </aside>

        {/* Center Main Slide Canvas */}
        <main
          className={cn(
            "flex-1 min-w-0 p-5 sm:p-8 flex flex-col justify-between transition-colors duration-200",
            isDarkMode ? "bg-slate-900 text-slate-100" : "bg-slate-100 text-slate-900"
          )}
        >
          <div>
            {/* Slide Top Metadata Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-300/70 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400">
                  {activeTopic.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                  {activeTopic.title}
                </h2>
              </div>

              {/* Stepper Controls: < 02 / 10 > */}
              <div className="flex items-center gap-2 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev > 1 ? prev - 1 : 10))}
                  className="h-8 w-8 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Previous Slide"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>

                <div className="px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-mono font-bold tracking-wider">
                  {String(currentSlide).padStart(2, "0")} / 10
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev < 10 ? prev + 1 : 1))}
                  className="h-8 w-8 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  title="Next Slide"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Slide Subtitle / Summary paragraph */}
            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              {activeTopic.summary}
            </p>

            {/* Dynamic Slide Content by ID */}
            <div className="mt-6">
              {/* SLIDE 2: Life Before This System (The exact layout from user's screenshot) */}
              {currentSlide === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  {/* 4 Problem Cards in 2x2 Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Card 1: Manual Math */}
                    <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 p-4.5 transition-all">
                      <div className="flex items-center gap-2.5 font-bold text-sm text-rose-950 dark:text-rose-200 mb-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/80 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300">
                          <NumberIcon className="h-4 w-4" />
                        </span>
                        <span>Manual Math on Calculators</span>
                      </div>
                      <p className="text-xs text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                        Operators divided active megawatts across switchgears by hand. Arithmetic errors risked severe grid deviation penalties from EDC.
                      </p>
                    </div>

                    {/* Card 2: Telegram Chat Chaos */}
                    <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 p-4.5 transition-all">
                      <div className="flex items-center gap-2.5 font-bold text-sm text-rose-950 dark:text-rose-200 mb-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/80 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300">
                          <CommentIcon className="h-4 w-4" />
                        </span>
                        <span>Chat Group Chaos (Telegram)</span>
                      </div>
                      <p className="text-xs text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                        Battery alarms were sent into noisy group chats with 1,000+ daily messages. Critical cell temperature warnings got buried and lost.
                      </p>
                    </div>

                    {/* Card 3: Paper Shift Books */}
                    <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 p-4.5 transition-all">
                      <div className="flex items-center gap-2.5 font-bold text-sm text-rose-950 dark:text-rose-200 mb-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/80 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300">
                          <BookIcon className="h-4 w-4" />
                        </span>
                        <span>Paper Shift Handover Books</span>
                      </div>
                      <p className="text-xs text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                        When Shift A left and Shift B arrived, handovers were scribbled on paper or told orally. Breaker problems and open tasks were forgotten.
                      </p>
                    </div>

                    {/* Card 4: Delayed Reports */}
                    <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 p-4.5 transition-all">
                      <div className="flex items-center gap-2.5 font-bold text-sm text-rose-950 dark:text-rose-200 mb-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-200/80 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300">
                          <ClockIcon className="h-4 w-4" />
                        </span>
                        <span>Delayed Morning Reports</span>
                      </div>
                      <p className="text-xs text-rose-900/80 dark:text-rose-200/80 leading-relaxed">
                        Engineers spent over 2 hours every morning copy-pasting numbers from 15 Excel sheets to tell the CEO what happened yesterday.
                      </p>
                    </div>
                  </div>

                  {/* 3 Comparison Preview Screens matching bottom of Slide 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
                    {/* Preview 1: Old Paper Logbooks */}
                    <div className="rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 shadow-sm flex flex-col justify-between">
                      <div className="inline-flex items-center gap-1.5 bg-slate-900 text-slate-100 text-xs px-2.5 py-1 rounded-md font-semibold mb-2.5 self-start">
                        <span>— Old Paper Logbooks</span>
                      </div>
                      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 p-2.5 space-y-1.5 text-xs text-amber-900 dark:text-amber-200 font-mono">
                        <div className="flex justify-between border-b border-amber-200/50 pb-1">
                          <span>08:15 SHIFT HANDOVER</span>
                          <span className="text-amber-600">HANDWRITTEN</span>
                        </div>
                        <p className="italic">&ldquo;Inverter #4 tripped at 03:20. Cell pack C-12 high temp warning. Paper log filed in shelf 2.&rdquo;</p>
                        <div className="text-rose-600 dark:text-rose-400 font-bold text-xs pt-1">
                          ✗ Untracked, lost history
                        </div>
                      </div>
                    </div>

                    {/* Preview 2: Unorganized Spreadsheets */}
                    <div className="rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 shadow-sm flex flex-col justify-between">
                      <div className="inline-flex items-center gap-1.5 bg-slate-900 text-slate-100 text-xs px-2.5 py-1 rounded-md font-semibold mb-2.5 self-start">
                        <span>— Unorganized Spreadsheets</span>
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 p-2.5 space-y-1.5 text-xs text-emerald-950 dark:text-emerald-200 font-mono">
                        <div className="flex justify-between border-b border-emerald-200/50 pb-1">
                          <span>BESS_dispatch_final_v3.xlsx</span>
                          <span className="text-rose-600 font-bold">#REF!</span>
                        </div>
                        <div className="grid grid-cols-3 gap-1 text-center text-xs">
                          <span className="bg-emerald-100 dark:bg-emerald-900/40 p-0.5 rounded">MW: 45.2</span>
                          <span className="bg-amber-100 dark:bg-amber-900/40 p-0.5 rounded">SoC: 78%</span>
                          <span className="bg-rose-100 dark:bg-rose-900/40 p-0.5 rounded">Δ: -1.8</span>
                        </div>
                        <div className="text-rose-600 dark:text-rose-400 font-bold text-xs pt-1">
                          ✗ High formula error risk
                        </div>
                      </div>
                    </div>

                    {/* Preview 3: Now: Unified Dashboard */}
                    <div className="rounded-xl border border-blue-400 dark:border-blue-700 bg-blue-50/50 dark:bg-blue-950/30 p-3 shadow-md flex flex-col justify-between ring-2 ring-blue-500/20">
                      <div className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-xs px-2.5 py-1 rounded-md font-semibold mb-2.5 self-start">
                        <span>— Now: Unified Dashboard</span>
                      </div>
                      <div className="rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 p-2.5 space-y-1.5 text-xs font-mono">
                        <div className="flex justify-between border-b border-blue-100 dark:border-blue-900 pb-1 text-blue-900 dark:text-blue-200 font-bold">
                          <span>LIVE TELEMETRY STREAM</span>
                          <span className="text-emerald-600">● 100% SYNC</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                          <span>6 Plants Status:</span>
                          <span className="font-bold text-emerald-600">ALL NOMINAL</span>
                        </div>
                        <div className="text-emerald-600 dark:text-emerald-400 font-bold text-xs pt-1">
                          ✓ Automated sub-second validation
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 4: 4 Connected Offices (from Image 4 & SchneiTec architecture) */}
              {currentSlide === 4 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {/* OPS Office */}
                    <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-emerald-100 dark:border-emerald-900/50">
                          <span className="rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 text-xs font-bold">
                            OPS
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            4 Tools
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          Operation Office
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                          Battery energy storage
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                            <span>Real-time SCADA telemetry for all 6 plants</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                            <span>Grid power dispatch with Delta=0 math check</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                            <span>24/7 continuous 3-shift handover protocol</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                            <span>Hourly generation logs & Telegram broadcast</span>
                          </li>
                        </ul>
                      </div>
                      <div className="mt-4 pt-3 border-t border-emerald-100 dark:border-emerald-900/50 text-center">
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          ✓ 24/7 Uninterrupted Grid Control
                        </span>
                      </div>
                    </div>

                    {/* CMO Office */}
                    <div className="rounded-2xl border border-blue-300 dark:border-blue-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-blue-100 dark:border-blue-900/50">
                          <span className="rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 text-xs font-bold">
                            CMO
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            4 Tools
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          Central Maintenance
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                          Technical clearinghouse
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1 shrink-0" />
                            <span>Master BESS incident clearinghouse register</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1 shrink-0" />
                            <span>3-Stage lifecycle (Open - Progress - Solved)</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1 shrink-0" />
                            <span>Preventive inspections & thermal hotspot scans</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1 shrink-0" />
                            <span>Fault Tree Analysis (FTA) root-cause builder</span>
                          </li>
                        </ul>
                      </div>
                      <div className="mt-4 pt-3 border-t border-blue-100 dark:border-blue-900/50 text-center">
                        <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                          ✓ Battery Longevity & Zero Drop
                        </span>
                      </div>
                    </div>

                    {/* GAO Office */}
                    <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-amber-100 dark:border-amber-900/50">
                          <span className="rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-2 py-0.5 text-xs font-bold">
                            GAO
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            4 Tools
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          General Affairs
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                          Logistics & Administration
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                            <span>Digital A4 expense reference & BOQ workflows</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                            <span>Procurement requests & quotation verification</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                            <span>Multi-plant warehouse stock & spare cell inventory</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1 shrink-0" />
                            <span>Service vehicle tracking & EDC utility audits</span>
                          </li>
                        </ul>
                      </div>
                      <div className="mt-4 pt-3 border-t border-amber-100 dark:border-amber-900/50 text-center">
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                          ✓ 100% Accounted Resources
                        </span>
                      </div>
                    </div>

                    {/* PAC Office */}
                    <div className="rounded-2xl border border-purple-300 dark:border-purple-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-purple-100 dark:border-purple-900/50">
                          <span className="rounded bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 px-2 py-0.5 text-xs font-bold">
                            PAC
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            3 Tools
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          Performance & Compliance
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                          Executive intelligence
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 mt-1 shrink-0" />
                            <span>Automated CEO Daily Intelligence brief</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 mt-1 shrink-0" />
                            <span>Standard syntax: CRITICAL: Project - Issue</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 mt-1 shrink-0" />
                            <span>Grid availability contract scoring (99.8%)</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 mt-1 shrink-0" />
                            <span>Battery pack State-of-Health (SOH) modeling</span>
                          </li>
                        </ul>
                      </div>
                      <div className="mt-4 pt-3 border-t border-purple-100 dark:border-purple-900/50 text-center">
                        <span className="text-xs font-semibold text-purple-700 dark:text-purple-300">
                          ✓ Executive Decision Intelligence
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Digital Synergy Loop Banner */}
                  <div className="rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-3.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm">
                    <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                      <ZapIcon className="h-4 w-4" />
                      Digital Synergy Loop:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 font-medium">
                      OPS logs grid telemetry → CMO clears technical incidents → GAO supplies parts & logistics → PAC rolls up CEO intelligence.
                    </span>
                  </div>
                </div>
              )}

              {/* SLIDE 1: Why We Built This */}
              {currentSlide === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 shadow-sm">
                      <div className="h-8 w-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold mb-3">
                        01
                      </div>
                      <h3 className="font-bold text-base mb-1">National Grid Scale</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Coordinating 2,160+ MWh of utility-scale battery energy storage across 6 primary substations in Cambodia to stabilize national electricity supply and integrate renewable power.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 shadow-sm">
                      <div className="h-8 w-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold mb-3">
                        02
                      </div>
                      <h3 className="font-bold text-base mb-1">Zero-Deviation Compliance</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Eliminating human arithmetic errors in active and reactive power dispatch through automated validation algorithms that guarantee zero deviation penalties from EDC.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 shadow-sm">
                      <div className="h-8 w-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold mb-3">
                        03
                      </div>
                      <h3 className="font-bold text-base mb-1">Connected Division Synergy</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Bridging operations, maintenance, logistics, and executive analytics into one immutable clearinghouse so zero alarms, work orders, or handover details get forgotten.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 shadow-sm">
                      <div className="h-8 w-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold mb-3">
                        04
                      </div>
                      <h3 className="font-bold text-base mb-1">Long-Term Asset Preservation</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Protecting battery cell State-of-Health (SOH) and mitigating thermal runaway risks via 24/7 telemetry and automated early degradation detection models.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: Why We Need It */}
              {currentSlide === 3 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-950 p-5">
                      <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold mb-2 text-sm">
                        <AlertIcon className="h-5 w-5" />
                        <span>Avoid EDC Grid Frequency Fines</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Electricite du Cambodge enforces strict ramp-rate and frequency boundaries. Uncoordinated megawatt injections trigger severe contractual penalties that our automated Delta=0 engine prevents.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-950 p-5">
                      <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold mb-2 text-sm">
                        <ShieldCheckIcon className="h-5 w-5" />
                        <span>Thermal Runaway Safeguards</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Lithium iron phosphate cells require tight temperature windows. Real-time SCADA thresholds flag thermal imbalances in seconds rather than discovering them hours later.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-white dark:bg-slate-950 p-5">
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold mb-2 text-sm">
                        <ClockIcon className="h-5 w-5" />
                        <span>24/7 Operational Continuity</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Shifts change three times daily. Digital handovers ensure open breaker alerts, cooling issues, and maintenance tickets carry over seamlessly between operators.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-950 p-5">
                      <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold mb-2 text-sm">
                        <TrophyIcon className="h-5 w-5" />
                        <span>99.8% Grid Availability Commitment</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Continuous uptime scoring ensures all 6 substations meet peak shaving and frequency response obligations, maximizing dispatch revenue and system credibility.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDES 5 to 8: Office Deep Dives */}
              {currentSlide >= 5 && currentSlide <= 8 && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-sm space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                    <span className="font-bold text-sm text-blue-600 dark:text-blue-400">
                      Detailed Office Blueprint & Workflow Architecture
                    </span>
                    <span className="text-xs font-mono bg-slate-100 dark:bg-slate-900 px-2.5 py-1 rounded">
                      Production Live
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-3">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        Core System Responsibilities
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Dedicated engineering modules built to handle high-frequency SCADA telemetry, automated reporting pipelines, and structured operational handoffs.
                      </p>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">Key Functional Metrics:</div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Data Sampling Rate:</span>
                          <span className="font-mono font-bold text-slate-900 dark:text-slate-100">Sub-second / 1000ms</span>
                        </div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Dispatch Verification:</span>
                          <span className="font-mono font-bold text-emerald-600">Delta = 0 MW Verified</span>
                        </div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400">
                          <span>Telegram Alert Latency:</span>
                          <span className="font-mono font-bold text-blue-600">&lt; 3.2 seconds</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        Operational Workflows
                      </h4>
                      <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                        <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                          <span className="font-bold text-slate-900 dark:text-slate-100">1. Ingestion:</span> SCADA signals stream directly to the central gateway with automated checksum validation.
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                          <span className="font-bold text-slate-900 dark:text-slate-100">2. Processing:</span> Arithmetic rules evaluate inverter status, battery pack voltages, and power setpoints.
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                          <span className="font-bold text-slate-900 dark:text-slate-100">3. Distribution:</span> Automated rollups deliver insights to field tablets, control monitors, and executive briefings.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 9: Delivered Wins */}
              {currentSlide === 9 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                    <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 text-center">
                      <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                        80%
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1">
                        Faster Handovers
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Cut from 45 min to under 9 min
                      </p>
                    </div>

                    <div className="rounded-2xl border border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20 p-4 text-center">
                      <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">
                        0
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1">
                        Dispatch Math Errors
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        100% automated verification
                      </p>
                    </div>

                    <div className="rounded-2xl border border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/20 p-4 text-center">
                      <div className="text-2xl sm:text-3xl font-extrabold text-purple-600">
                        100%
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1">
                        Paperless Logbooks
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Zero physical books lost
                      </p>
                    </div>

                    <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 p-4 text-center">
                      <div className="text-2xl sm:text-3xl font-extrabold text-amber-600">
                        99.8%
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 mt-1">
                        Grid Availability
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Across all 6 substations
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 10: 2027 Roadmap */}
              {currentSlide === 10 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-blue-300 dark:border-blue-800 bg-white dark:bg-slate-950 p-4.5">
                      <div className="flex items-center gap-2 font-bold text-sm text-blue-600 dark:text-blue-400 mb-2">
                        <SparkleFillIcon className="h-4 w-4" />
                        <span>AI Cell Degradation Forecast</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Long short-term memory (LSTM) neural networks modeling cycle-life curves to predict module replacement requirements 6 months in advance.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-purple-300 dark:border-purple-800 bg-white dark:bg-slate-950 p-4.5">
                      <div className="flex items-center gap-2 font-bold text-sm text-purple-600 dark:text-purple-400 mb-2">
                        <PulseIcon className="h-4 w-4" />
                        <span>Substation Mobile Field Companion</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Offline-first Progressive Web App (PWA) with Bluetooth SCADA connection for remote substation maintenance in zero-signal areas.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-950 p-4.5">
                      <div className="flex items-center gap-2 font-bold text-sm text-amber-600 dark:text-amber-400 mb-2">
                        <WorkflowIcon className="h-4 w-4" />
                        <span>Automated Drone Thermal Mapping</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Computer vision pipeline analyzing aerial infrared scans to pinpoint inverter cooling anomalies and cell hot spots automatically.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-950 p-4.5">
                      <div className="flex items-center gap-2 font-bold text-sm text-emerald-600 dark:text-emerald-400 mb-2">
                        <ZapIcon className="h-4 w-4" />
                        <span>Autonomous Frequency Arbitrage</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Algorithmic power dispatch optimizing revenue against dynamic grid tariffs while staying within cell health constraints.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Navigation & Keyboard Shortcuts Bar */}
          <div className="mt-8 pt-4 border-t border-slate-300/70 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            {/* Keyboard hint */}
            <div className="flex flex-wrap items-center gap-1.5 text-slate-500 dark:text-slate-400 font-mono">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Keyboard:</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold">
                space / →
              </kbd>
              <span>Next</span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold">
                ←
              </kbd>
              <span>Prev</span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold">
                1-9, 0
              </kbd>
              <span>Jump</span>
            </div>

            {/* Back & Next Slide Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev > 1 ? prev - 1 : 10))}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-sm"
              >
                Back
              </button>

              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => (prev < 10 ? prev + 1 : 1))}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span>Next Slide</span>
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </main>

        {/* Right Sidebar: HISTORY / SLIDES (10 Topics) */}
        <aside className="w-full xl:w-64 shrink-0 bg-slate-950 border-l border-slate-800/80 p-3.5 flex flex-col justify-between hidden xl:flex">
          <div>
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/60">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                HISTORY / SLIDES
              </span>
              <span className="rounded bg-blue-900/40 text-blue-300 px-1.5 py-0.5 text-xs font-mono font-semibold border border-blue-800/40">
                10 Topics
              </span>
            </div>

            {/* List of 10 Topics */}
            <div className="space-y-1.5">
              {SLIDE_TOPICS.map((topic) => {
                const isActive = topic.id === currentSlide;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setCurrentSlide(topic.id)}
                    className={cn(
                      "w-full text-left p-2.5 rounded-xl transition-all cursor-pointer block",
                      isActive
                        ? "bg-white text-slate-950 font-bold shadow-md"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold leading-tight">
                      <span>{topic.id}.</span>
                      <span className="truncate">{topic.title.replace(/^[0-9]+\.\s*/, "")}</span>
                    </div>
                    <div
                      className={cn(
                        "text-xs truncate mt-0.5 font-normal",
                        isActive ? "text-slate-600" : "text-slate-400"
                      )}
                    >
                      {topic.rightSub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer in Right Sidebar */}
          <div className="pt-4 border-t border-slate-800/80 mt-4 text-xs text-slate-400">
            <div className="font-bold text-slate-300">SchneiTec Energy Storage</div>
            <div className="font-mono text-slate-400">v2.0 Executive Edition</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
