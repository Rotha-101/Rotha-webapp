"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Network,
  Presentation,
  Zap,
} from "lucide-react";

import { SchneiTecEssDiagram } from "@/components/primitives/schneitec-ess-diagram";
import { SntPresentationDeck } from "@/components/primitives/snt-presentation-deck";

export function SchneiTecDiagramToggle() {
  const [isOpen, setIsOpen] = useState(true);
  const [viewMode, setViewMode] = useState<"deck" | "diagram">("deck");

  return (
    <div className="w-full mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500/10 dark:bg-blue-950/40 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-colors border border-blue-500/20 shadow-sm"
          >
            <Presentation className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>
              {isOpen ? "Hide Executive Briefing Deck" : "View SNT ESS Executive Briefing (10 Slides)"}
            </span>
            {isOpen ? (
              <ChevronUp className="h-3.5 w-3.5 ml-1" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 ml-1" />
            )}
          </button>

          {isOpen && (
            <div className="inline-flex items-center rounded-xl border border-neutral-200 dark:border-neutral-800 p-0.5 bg-neutral-100 dark:bg-neutral-900 text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode("deck")}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  viewMode === "deck"
                    ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold shadow-xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>PPT Slide Deck (10 Topics)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("diagram")}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  viewMode === "diagram"
                    ? "bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-bold shadow-xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>4 Offices Blueprint</span>
              </button>
            </div>
          )}
        </div>

        <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 hidden sm:inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-blue-500" />
          Interactive PPT Slide Mode
        </span>
      </div>

      {isOpen && (
        <div className="mt-3 animate-in fade-in slide-in-from-top-2 duration-300">
          {viewMode === "deck" ? <SntPresentationDeck /> : <SchneiTecEssDiagram />}
        </div>
      )}
    </div>
  );
}
