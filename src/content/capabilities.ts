import type { CapabilitiesContent } from "./types";

export const CAPABILITIES = {
  header: {
    id: "services",
    eyebrow: "Core Engineering Focus",
    heading: "Applied Systems & Predictive Domains",
    subhead:
      "From sub-second SCADA power dispatch across 2,160+ MWh of national grid storage to macroeconomic state-space forecasting.",
  },
  items: [
    {
      id: "bess-analytics",
      icon: "battery",
      title: "Utility-Scale BESS & SCADA Telemetry",
      body: "Real-time ingestion and validation across 6 national high-voltage substations. Automated Delta = 0 active/reactive power dispatch verification, frequency ramp compliance, and cell-level thermal runaway monitoring preventing EDC grid penalties.",
    },
    {
      id: "ml-forecasting",
      icon: "chart",
      title: "Hybrid Econometric & Time-Series Modeling",
      body: "Architecting multi-stage forecasting engines for the Ministry of Planning, fusing SARIMAX state-space methods with LSTM and XGBoost residual learners. Engineered for structural break resilience and macroeconomic inflation projection.",
    },
    {
      id: "soh-modeling",
      icon: "database",
      title: "Battery Degradation & State-of-Health (SOH)",
      body: "Long-term capacity fade modeling across 2,160+ MWh lithium iron phosphate (LFP) installations. Combining drone infrared thermography scans, internal resistance estimators, and cycle-count tracking to ensure guaranteed 99.8% asset availability.",
    },
    {
      id: "predictive-ml",
      icon: "brain",
      title: "Production MLOps & Operational Synergy",
      body: "Bridging Control Rooms (OPS), Maintenance (CMO), Logistics (GAO), and Executive Briefings (PAC). Sub-second streaming data pipelines, automated Telegram operational bots, and automated 7:00 AM CEO intelligence briefs.",
    },
  ],
} as const satisfies CapabilitiesContent;
