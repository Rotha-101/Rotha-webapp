"use client";

import { useState } from "react";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  ProjectIcon,
  StackIcon,
  WorkflowIcon,
  ZapIcon,
} from "@primer/octicons-react";

import { SchneiTecEssDiagram } from "@/components/primitives/schneitec-ess-diagram";
import { SntPresentationDeck } from "@/components/primitives/snt-presentation-deck";

export function SchneiTecDiagramToggle() {
  const [isOpen, setIsOpen] = useState(true);
  const [viewMode, setViewMode] = useState<"deck" | "diagram">("deck");

  return (
    <div className="w-full mt-4 pt-4 border-t border-line-muted">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center gap-2 rounded-md bg-accent-subtle px-3 py-1.5 text-caption font-semibold text-accent hover:bg-hover transition-colors border border-accent-muted cursor-pointer"
          >
            <ProjectIcon className="h-4 w-4 text-accent" />
            <span>
              {isOpen ? "Hide Executive Briefing Deck" : "View SNT ESS Executive Briefing (10 Slides)"}
            </span>
            {isOpen ? (
              <ChevronUpIcon className="h-3.5 w-3.5 ml-1" />
            ) : (
              <ChevronDownIcon className="h-3.5 w-3.5 ml-1" />
            )}
          </button>

          {isOpen && (
            <div className="inline-flex items-center rounded-md border border-line p-0.5 bg-canvas-subtle text-caption font-medium">
              <button
                type="button"
                onClick={() => setViewMode("deck")}
                className={`px-3 py-1 rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                  viewMode === "deck"
                    ? "bg-canvas text-accent font-semibold shadow-xs"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <StackIcon className="h-3.5 w-3.5" />
                <span>PPT Slide Deck (10 Topics)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("diagram")}
                className={`px-3 py-1 rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer ${
                  viewMode === "diagram"
                    ? "bg-canvas text-success font-semibold shadow-xs"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                <WorkflowIcon className="h-3.5 w-3.5" />
                <span>4 Offices Blueprint</span>
              </button>
            </div>
          )}
        </div>

        <span className="text-caption font-medium text-fg-muted hidden sm:inline-flex items-center gap-1.5">
          <ZapIcon className="h-3.5 w-3.5 text-accent" />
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
