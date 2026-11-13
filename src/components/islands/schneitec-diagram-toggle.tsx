"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Network, Zap } from "lucide-react";

import { SchneiTecEssDiagram } from "@/components/primitives/schneitec-ess-diagram";

export function SchneiTecDiagramToggle() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-full mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-950/40 px-3.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors border border-emerald-500/20"
        >
          <Network className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>
            {isOpen ? "Hide Division Architecture Diagram" : "View SchneiTec ESS: 4 Connected Offices Diagram"}
          </span>
          {isOpen ? (
            <ChevronUp className="h-3.5 w-3.5 ml-1" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 ml-1" />
          )}
        </button>

        <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 hidden sm:inline-flex items-center gap-1">
          <Zap className="h-3 w-3 text-emerald-500" />
          Live Architecture Briefing
        </span>
      </div>

      {isOpen && (
        <div className="mt-3 animate-in fade-in slide-in-from-top-2 duration-300">
          <SchneiTecEssDiagram />
        </div>
      )}
    </div>
  );
}
