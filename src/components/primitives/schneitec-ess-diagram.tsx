"use client";

import { useState } from "react";
import { Activity, ChevronRight, Zap } from "lucide-react";

import { cn } from "@/lib/cn";

export interface OfficeData {
  id: "ops" | "cmo" | "gao" | "pac";
  code: string;
  toolCount: number;
  title: string;
  subtitle: string;
  accent: {
    badgeBg: string;
    badgeText: string;
    border: string;
    borderActive: string;
    lightBg: string;
    glow: string;
    tagBg: string;
    tagText: string;
  };
  bullets: string[];
  footerTag: string;
}

const OFFICES: OfficeData[] = [
  {
    id: "ops",
    code: "OPS",
    toolCount: 4,
    title: "Operation Office",
    subtitle: "Battery energy storage",
    accent: {
      badgeBg: "bg-emerald-100 dark:bg-emerald-950/70",
      badgeText: "text-emerald-700 dark:text-emerald-300",
      border: "border-emerald-200 dark:border-emerald-800/60",
      borderActive: "border-emerald-500 dark:border-emerald-400",
      lightBg: "bg-emerald-50/50 dark:bg-emerald-950/20",
      glow: "ring-emerald-500/20",
      tagBg: "bg-emerald-100/70 dark:bg-emerald-900/40",
      tagText: "text-emerald-800 dark:text-emerald-200",
    },
    bullets: [
      "Real-time SCADA telemetry for all 6 plants",
      "Grid power dispatch with Δ = 0 math check",
      "24/7 continuous 3-shift handover protocol",
      "Hourly generation logs & Telegram broadcast",
    ],
    footerTag: "✓ 24/7 Uninterrupted Grid Control",
  },
  {
    id: "cmo",
    code: "CMO",
    toolCount: 4,
    title: "Central Maintenance",
    subtitle: "Central maintenance",
    accent: {
      badgeBg: "bg-blue-100 dark:bg-blue-950/70",
      badgeText: "text-blue-700 dark:text-blue-300",
      border: "border-blue-200 dark:border-blue-800/60",
      borderActive: "border-blue-500 dark:border-blue-400",
      lightBg: "bg-blue-50/50 dark:bg-blue-950/20",
      glow: "ring-blue-500/20",
      tagBg: "bg-blue-100/70 dark:bg-blue-900/40",
      tagText: "text-blue-800 dark:text-blue-200",
    },
    bullets: [
      "Master BESS incident clearinghouse register",
      "3-Stage lifecycle (Open → Progress → Solved)",
      "Preventive inspections & thermal hotspot scans",
      "Fault Tree Analysis (FTA) root-cause builder",
    ],
    footerTag: "✓ Battery Longevity & Zero Drop",
  },
  {
    id: "gao",
    code: "GAO",
    toolCount: 4,
    title: "General Affairs",
    subtitle: "Administration",
    accent: {
      badgeBg: "bg-amber-100 dark:bg-amber-950/70",
      badgeText: "text-amber-700 dark:text-amber-300",
      border: "border-amber-200 dark:border-amber-800/60",
      borderActive: "border-amber-500 dark:border-amber-400",
      lightBg: "bg-amber-50/50 dark:bg-amber-950/20",
      glow: "ring-amber-500/20",
      tagBg: "bg-amber-100/70 dark:bg-amber-900/40",
      tagText: "text-amber-800 dark:text-amber-200",
    },
    bullets: [
      "Digital A4 expense reference & BOQ workflows",
      "Procurement requests & quotation verification",
      "Multi-plant warehouse stock & spare cell inventory",
      "Service vehicle tracking & EDC utility audits",
    ],
    footerTag: "✓ 100% Accounted Resources",
  },
  {
    id: "pac",
    code: "PAC",
    toolCount: 3,
    title: "Performance & Compliance",
    subtitle: "Analysis & compliance",
    accent: {
      badgeBg: "bg-purple-100 dark:bg-purple-950/70",
      badgeText: "text-purple-700 dark:text-purple-300",
      border: "border-purple-200 dark:border-purple-800/60",
      borderActive: "border-purple-500 dark:border-purple-400",
      lightBg: "bg-purple-50/50 dark:bg-purple-950/20",
      glow: "ring-purple-500/20",
      tagBg: "bg-purple-100/70 dark:bg-purple-900/40",
      tagText: "text-purple-800 dark:text-purple-200",
    },
    bullets: [
      "Automated CEO Daily Intelligence brief",
      "Standard syntax: CRITICAL: Project — Issue",
      "Grid availability contract scoring (99.8%)",
      "Battery pack State-of-Health (SOH) modeling",
    ],
    footerTag: "✓ Executive Decision Intelligence",
  },
];

export function SchneiTecEssDiagram() {
  const [activeOffice, setActiveOffice] = useState<string | null>(null);

  return (
    <div className="w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/90 shadow-sm overflow-hidden p-5 sm:p-7 transition-all">
      {/* Top Briefing Header Bar */}
      <div className="flex flex-col gap-3 pb-6 border-b border-neutral-100 dark:border-neutral-800/80 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-neutral-900 dark:text-neutral-100">
                SchneiTec
              </span>
              <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                ESS PLATFORM
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              BESS Division · Office & Tools Architecture Briefing
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:self-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 px-3 py-1 text-xs font-medium text-neutral-600 dark:text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            1. Division Architecture: 4 Connected Offices
          </span>
          <span className="rounded-full bg-neutral-100/70 dark:bg-neutral-800/60 px-2.5 py-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            2,160+ MWh FLEET
          </span>
        </div>
      </div>

      {/* Main Heading */}
      <div className="pt-6 pb-5">
        <span className="text-xs font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
          DIVISION STRUCTURE
        </span>
        <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          SchneiTec ESS: 4 Connected Offices
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-2xl">
          Unified digital governance architecture coordinating utility-scale battery dispatch, maintenance clearinghouse, administrative supply chains, and executive intelligence.
        </p>
      </div>

      {/* 4 Connected Office Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-2">
        {OFFICES.map((office) => {
          const isActive = activeOffice === office.id;
          return (
            <div
              key={office.id}
              onMouseEnter={() => setActiveOffice(office.id)}
              onMouseLeave={() => setActiveOffice(null)}
              className={cn(
                "flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-all duration-200 cursor-default",
                office.accent.border,
                isActive
                  ? cn(office.accent.borderActive, "shadow-md ring-2", office.accent.glow, office.accent.lightBg)
                  : "bg-neutral-50/60 dark:bg-neutral-900/50 hover:bg-white dark:hover:bg-neutral-900 hover:shadow-sm",
              )}
            >
              <div>
                {/* Header Pills: Code + Tool Count */}
                <div className="flex items-center justify-between pb-3">
                  <span
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-bold tracking-wider",
                      office.accent.badgeBg,
                      office.accent.badgeText,
                    )}
                  >
                    {office.code}
                  </span>
                  <span className="rounded-full bg-neutral-200/60 dark:bg-neutral-800 px-2 py-0.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    {office.toolCount} Tools
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h4 className="font-bold text-base text-neutral-900 dark:text-neutral-100">
                  {office.title}
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 capitalize mb-4">
                  {office.subtitle}
                </p>

                {/* Bullet List */}
                <ul className="space-y-2.5 text-xs text-neutral-700 dark:text-neutral-300">
                  {office.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Tag */}
              <div className="pt-5 mt-4 border-t border-neutral-200/60 dark:border-neutral-800">
                <span
                  className={cn(
                    "inline-flex w-full items-center justify-center rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold tracking-tight transition-colors",
                    office.accent.tagBg,
                    office.accent.tagText,
                  )}
                >
                  {office.footerTag}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Synergy Loop Banner */}
      <div className="mt-6 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 p-4 transition-colors">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs">
          <span className="font-bold shrink-0 text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
            <Activity className="h-4 w-4" />
            Digital Synergy Loop:
          </span>
          <div className="flex flex-wrap items-center gap-1.5 text-neutral-600 dark:text-neutral-300 font-medium">
            <span
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                activeOffice === "ops" ? "bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 font-semibold" : ""
              )}
            >
              OPS logs grid telemetry
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                activeOffice === "cmo" ? "bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 font-semibold" : ""
              )}
            >
              CMO clears technical incidents
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                activeOffice === "gao" ? "bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-100 font-semibold" : ""
              )}
            >
              GAO supplies parts & logistics
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                activeOffice === "pac" ? "bg-purple-200 dark:bg-purple-900 text-purple-900 dark:text-purple-100 font-semibold" : ""
              )}
            >
              PAC rolls up CEO intelligence
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
