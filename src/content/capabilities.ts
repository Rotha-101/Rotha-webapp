import type { CapabilitiesContent } from "./types";

export const CAPABILITIES = {
  header: {
    id: "services",
    eyebrow: "Services",
    heading: "Core technical capabilities.",
    subhead:
      "High-frequency time-series telemetry analysis, hybrid forecasting models, and end-to-end machine learning system engineering.",
  },
  items: [
    {
      id: "bess-analytics",
      icon: "battery",
      title: "BESS & SCADA telemetry analytics",
      body: "Analyzing high-frequency time-series telemetry (Active Power, Voltage, Frequency, SOC) from EMS and SCADA platforms. Correlating grid frequency with power dispatch, optimizing battery cycle health, and engineering automated anomaly detection for electrical fluctuations.",
    },
    {
      id: "ml-forecasting",
      icon: "chart",
      title: "Hybrid time-series forecasting",
      body: "Architecting hybrid forecasting pipelines combining XGBoost, LSTM, and SARIMAX models. Experienced in macroeconomic indicator forecasting, seasonal decomposition, stationarity testing, and econometric modeling for policy decision-making.",
    },
    {
      id: "predictive-ml",
      icon: "brain",
      title: "Predictive ML & data pipelines",
      body: "Developing complete machine learning pipelines from raw data cleaning and feature engineering to model deployment. Implementing regression, ensemble trees (Random Forest, XGBoost), SVR, and NLP solutions with rigorous statistical validation.",
    },
  ],
} as const satisfies CapabilitiesContent;
