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
    <div className="w-full mt-4 pt-4 border-t border-forest-500/40">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-sage-100 hover:bg-forest-750 transition-colors border border-forest-500/60 shadow-sm"
          >
            <Presentation className="h-4 w-4 text-sage-300" />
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
            <div className="inline-flex items-center rounded-full border border-forest-500/50 p-0.5 bg-forest-900 text-xs font-medium">
              <button
                type="button"
                onClick={() => setViewMode("deck")}
                className={`px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
                  viewMode === "deck"
                    ? "bg-sage-100 text-forest-950 font-bold shadow-xs"
                    : "text-sage-400 hover:text-sage-100"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>PPT Slide Deck (10 Topics)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("diagram")}
                className={`px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
                  viewMode === "diagram"
                    ? "bg-sage-100 text-forest-950 font-bold shadow-xs"
                    : "text-sage-400 hover:text-sage-100"
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>4 Offices Blueprint</span>
              </button>
            </div>
          )}
        </div>

        <span className="text-xs font-mono text-sage-400 hidden sm:inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-sage-300" />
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
