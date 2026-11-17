import type { FaqContent } from "./types";

export const FAQ = {
  header: {
    id: "faq",
    eyebrow: "Technical & Methodological Notes",
    heading: "Engineering questions & domain rigor.",
    subhead:
      "Direct answers on real-time SCADA telemetry, automated Delta = 0 power balancing, and econometric state-space modeling.",
  },
  groupName: "faq",
  items: [
    {
      id: "roles",
      question: "What engineering domains and roles are you looking for?",
      answer:
        "Data Scientist, Machine Learning Engineer, and Energy Storage Telemetry positions. I specialize in real-time SCADA analytics, automated power dispatch verification, battery State-of-Health modeling, and econometric time-series forecasting.",
    },
    {
      id: "bess-experience",
      question: "How is the Delta = 0 power dispatch validated in real-time?",
      answer:
        "At SchneiTec ESS, our dispatch engine compares commanded MW values from the national grid operator (EDC) against real-time telemetry from 6 high-voltage substations. The mathematical balancing constraint requires sum(Active_Power_Dispatched) - Command_EDC = 0 within strict second-by-second tolerances to prevent grid deviation penalties.",
    },
    {
      id: "macro-forecasting",
      question: "How does your hybrid SARIMAX-LSTM model handle macroeconomic shocks?",
      answer:
        "At the Ministry of Planning, macroeconomic time-series exhibit both structural long-term seasonality and non-linear economic shocks. We deploy SARIMAX for linear econometric baseline decomposition, followed by a stacked LSTM neural network and XGBoost regression to capture non-linear volatility, minimizing MSE across walk-forward validation.",
    },
    {
      id: "soh-modeling",
      question: "What mathematical foundation estimates Battery State-of-Health (SOH)?",
      answer:
        "SOH degradation modeling combines Coulomb counting for immediate State-of-Charge (SOC) integration with recursive least-squares parameter estimation for internal cell resistance. Telemetry monitors voltage spreads, temperature rise during charging ramps, and capacity fade against factory curves, preventing thermal degradation.",
    },
    {
      id: "academic-background",
      question: "What is your academic foundation in Applied Mathematics & Statistics?",
      answer:
        "I hold a 5-year Engineering Degree in Data Science from the Institute of Technology of Cambodia (ITC, 2020–2025), majoring in Applied Mathematics and Statistics. My engineering thesis centered on time-series econometric modeling and inflation forecasting in Cambodia.",
    },
    {
      id: "databases",
      question: "What database architectures and transactional guarantees do you design?",
      answer:
        "I architect relational databases with formal 3NF normalization, strict foreign key constraints, composite indexes for time-series queries, and ACID transactional guarantees across PostgreSQL and edge-distributed SQLite (Cloudflare D1), ensuring zero data loss across mission-critical dispatch records.",
    },
    {
      id: "contact-availability",
      question: "What is your availability for new engineering initiatives?",
      answer:
        "I am actively available for full-time Data Scientist, Machine Learning Engineer, and Energy Storage Telemetry roles. I welcome direct technical discussions and research inquiries via email at chearotha.itc.edu@gmail.com or phone at +855 97 4865 856.",
    },
  ],
} as const satisfies FaqContent;
