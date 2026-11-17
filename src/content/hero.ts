import headshot from "@/assets/images/chea-rotha-avatar.jpg";

import type { HeroContent } from "./types";

export const HERO = {
  id: "hero",
  eyebrow: "Applied Mathematics · BESS Data Governance · Predictive ML",
  headlineLead: "Chea Rotha",
  // Separate from headlineLead so it can sit in its own span — animated by
  // CSS, hidden from screen readers.
  wave: "",
  headlineClaim: "Applied Mathematics & Energy Storage Intelligence",
  subhead:
    "Applied Mathematics & Statistics graduate from the Institute of Technology of Cambodia (ITC). Directing SCADA telemetry, automated power dispatch (Delta = 0), and hybrid forecasting across 2,160+ MWh of national battery storage.",
  primary: { label: "Explore Systems & Work", href: "#work" },
  secondary: { label: "Direct Inquiries", href: "#contact" },
  location: "Toul Kork, Phnom Penh, Cambodia · ICT (UTC+7)",
  // Empty alt on purpose: the photo sits right beside the name in the <h1>,
  // and describing it would make a screen reader say the name twice.
  portrait: { src: headshot, alt: "" },
  // Hard limit: 32 characters per visible line — the typewriter clip is
  // text-length × 1ch and never wraps (white-space: pre), so a longer line
  // clips at the card edge on a 375px phone. One code point per terminal
  // cell: no emoji or wide glyphs here.
  terminal: {
    title: "rotha@dev",
    lines: [
      { kind: "prompt", text: "whoami" },
      { kind: "result", text: "Chea Rotha · Data Scientist" },
      { kind: "branch", text: "B.Eng. Data Science @ ITC" },
      { kind: "branch", text: "Applied Mathematics & Stats" },
      { kind: "branch", text: "BESS & SCADA data analysis" },
      { kind: "branch", text: "XGBoost · LSTM · Time Series" },
      { kind: "status", text: "Available for Data & ML roles" },
      { kind: "prompt", text: "contact --hire", cursor: true },
    ],
  },
} as const satisfies HeroContent;
