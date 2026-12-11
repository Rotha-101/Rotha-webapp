import { eq } from "drizzle-orm";

import * as t from "@/lib/db/schema";

import { connect } from "./connect";

async function seedArticles(db: ReturnType<typeof connect>["db"]) {
  const categories = await db.select().from(t.articleCategories);
  const categoryBySlug = new Map(categories.map((c) => [c.slug, c.id]));
  const [author] = await db.select().from(t.users).limit(1);

  const starterArticles: (typeof t.articles.$inferInsert)[] = [
    {
      title: "High-Frequency BESS Telemetry & SCADA Anomaly Detection",
      slug: "longitudinal-bess-scada-telemetry-analytics",
      summary:
        "Designing resilient 1-second EMS telemetry ingestion pipelines, cycle-counting degradation metrics, and automated cell voltage divergence alerts across utility-scale LFP battery installations.",
      categoryId: categoryBySlug.get("energy-storage-bess") ?? null,
      tags: ["BESS", "SCADA", "Time-Series", "Python"],
      authorId: author?.id ?? null,
      readingTimeMinutes: 9,
      featured: true,
      status: "published",
      publishedAt: new Date("2026-11-18T08:00:00Z"),
      viewCount: 412,
      sortOrder: 1,
      content: `# Operational Telemetry at Grid Scale

Utility-scale Lithium Iron Phosphate (LiFePO4) Battery Energy Storage Systems continuously emit multi-channel SCADA and EMS streams covering active power dispatch, grid frequency, DC bus voltage, cell-level thermal sensors, and State of Charge (SOC). Without clean ingestion validation, subtle Modbus sensor dropouts distort daily efficiency and degradation reporting.

> Reliable forecasting starts with deterministic telemetry hygiene: timestamp monotonicity, gap flags, and physical bounds checks must run before any model sees a frame.

## 1. Ingestion & Bounds Pipeline

We structure incoming 1-second frames into validated windows that compute dispatch compliance and cell-spread indicators inline:

\`\`\`python
import pandas as pd

def validate_bess_frame(df: pd.DataFrame, nominal_mwh: float = 40.0) -> pd.DataFrame:
    df = df.sort_values("timestamp").drop_duplicates("timestamp")
    df["c_rate"] = df["active_power_mw"] / nominal_mwh
    df["cell_delta_mv"] = (df["v_max_cell"] - df["v_min_cell"]) * 1000.0
    df["is_thermal_alert"] = (df["temp_max_cell"] - df["temp_min_cell"]) > 5.0
    return df.loc[df["soc_pct"].between(0.0, 100.0)].copy()
\`\`\`

## 2. Core Anomaly Signals Tracked Daily

- **SOC drift vs. Coulomb counting:** Flags shunt calibration drift during shallow cycling days.
- **NCC dispatch lag:** Measures the latency between National Control Center setpoint updates and inverter active power ramping.
- **Thermal rack skew:** Highlights HVAC exhaust hotspots before derating thresholds trigger.

## 3. Outcomes in Production

Automated validation and rolling 15-minute diagnostic rollups cut manual engineering triage time and give grid operations teams clear, auditable efficiency benchmarks every shift.`,
    },
    {
      title: "Hybrid XGBoost, LSTM & SARIMAX for Inflation Forecasting",
      slug: "hybrid-xgboost-lstm-sarimax-inflation-forecasting",
      summary:
        "Benchmarking residual-stacking architectures that combine structural econometric seasonality with non-linear gradient boosting and sequence neural networks on macroeconomic indicators.",
      categoryId: categoryBySlug.get("time-series-econometrics") ?? null,
      tags: ["Econometrics", "XGBoost", "LSTM", "SARIMAX"],
      authorId: author?.id ?? null,
      readingTimeMinutes: 11,
      featured: false,
      status: "published",
      publishedAt: new Date("2026-10-29T08:00:00Z"),
      viewCount: 328,
      sortOrder: 2,
      content: `# Why Single-Family Models Struggle with Macro Shocks

Consumer Price Index (CPI) series reflect both persistent seasonal trends and abrupt external supply shocks across fuel, agricultural commodities, and currency markets. Purely linear ARIMA specifications capture autocorrelation well during calm regimes, while tree ensembles excel at non-linear commodity pass-through effects.

## Hybrid Residual Decomposition

In our forecasting framework developed for national planning indicators, the linear component estimates trend and calendar seasonality first, leaving stationary residuals for tree and recurrent learners:

$$y_t = \\hat{y}^{\\text{SARIMAX}}_t + f_{\\text{XGBoost}}(X_t) + g_{\\text{LSTM}}(e_{t-k:t-1})$$

\`\`\`python
from xgboost import XGBRegressor

def fit_residual_booster(X_train, residuals):
    model = XGBRegressor(
        n_estimators=240,
        max_depth=3,
        learning_rate=0.04,
        subsample=0.85,
        random_state=42,
    )
    model.fit(X_train, residuals)
    return model
\`\`\`

## Key Modeling Lessons

1. **Expanding-window validation beats random K-fold:** Macroeconomic evaluation must strictly respect temporal ordering to prevent target leakage.
2. **Stationarity transforms stay explicit:** Differencing and Augmented Dickey-Fuller checks keep residual variances bounded across regimes.
3. **Ensemble simplicity wins stability:** Equal or validation-weighted blending outperformed deeper stacked meta-learners out of sample.`,
    },
    {
      title: "Leak-Free Feature Engineering for Renewable & ML Pipelines",
      slug: "production-feature-engineering-hydro-wind-forecasting",
      summary:
        "Practical patterns for lag construction, circular calendar encoding, rolling statistics, and conformal prediction intervals in scikit-learn and PyTorch forecasting workflows.",
      categoryId: categoryBySlug.get("machine-learning-ai") ?? null,
      tags: ["Machine Learning", "Python", "Feature Engineering", "Scikit-Learn"],
      authorId: author?.id ?? null,
      readingTimeMinutes: 8,
      featured: false,
      status: "published",
      publishedAt: new Date("2026-10-08T08:00:00Z"),
      viewCount: 276,
      sortOrder: 3,
      content: `# Avoiding Subtle Look-Ahead Leakage

The most common failure mode in tabular time-series benchmarks is accidental use of future information inside scaling, imputation, or rolling window aggregators. A model that reports optimistic RMSE offline will fail immediately once fed real-time production schedules.

## Causal Rolling Feature Builder

Always shift target lags strictly prior to rolling summaries inside a causal window:

\`\`\`python
import numpy as np

def add_causal_features(df, target="load_mw"):
    shifted = df[target].shift(1)
    df["lag_1h"] = df[target].shift(4)
    df["roll_mean_24h"] = shifted.rolling(96, min_periods=12).mean()
    df["hour_sin"] = np.sin(2 * np.pi * df["timestamp"].dt.hour / 24.0)
    df["hour_cos"] = np.cos(2 * np.pi * df["timestamp"].dt.hour / 24.0)
    return df
\`\`\`

- **Fit transformers strictly per fold:** Scalers, encoders, and outlier caps belong inside each cross-validation split.
- **Publish calibrated intervals:** Operational dispatch planners benefit far more from well-calibrated 10th/90th quantile bands than point predictions alone.`,
    },
    {
      title: "Designing Time-Series Telemetry Schemas in PostgreSQL",
      slug: "designing-high-throughput-postgres-timeseries-schemas",
      summary:
        "Partitioning patterns, BRIN indexing tradeoffs, downsampling rollups, and typed SQL pipelines for billion-row engineering telemetry datasets without heavy external infrastructure.",
      categoryId: categoryBySlug.get("data-engineering") ?? null,
      tags: ["PostgreSQL", "Data Engineering", "SQL", "Architecture"],
      authorId: author?.id ?? null,
      readingTimeMinutes: 7,
      featured: false,
      status: "published",
      publishedAt: new Date("2026-09-21T08:00:00Z"),
      viewCount: 219,
      sortOrder: 4,
      content: `# Keeping Analytical Telemetry Lean in Postgres

High-frequency engineering streams append thousands of measurements every minute. Choosing the right physical storage layout early lets plain PostgreSQL serve real-time analytical dashboards smoothly.

## Practical Schema Principles

- **Monthly range partitioning:** Dropping or archiving aged partitions avoids expensive vacuum bloat.
- **BRIN indexes on append-only timestamps:** Block Range Indexes consume a fraction of B-tree memory on monotonically ordered telemetry tables.
- **Downsampled summary tables:** Pre-aggregated 1-minute and 15-minute rollups power multi-month UI charts in milliseconds.

\`\`\`sql
CREATE INDEX IF NOT EXISTS telemetry_recorded_at_brin_idx
  ON bess_telemetry USING brin (recorded_at)
  WITH (pages_per_range = 64);
\`\`\`

Structured partitioning combined with typed Drizzle queries gives teams predictable latency without maintaining separate streaming clusters.`,
    },
  ];

  let inserted = 0;
  for (const item of starterArticles) {
    const existing = await db
      .select({ id: t.articles.id })
      .from(t.articles)
      .where(eq(t.articles.slug, item.slug));
    if (existing.length === 0) {
      await db.insert(t.articles).values(item);
      inserted++;
    }
  }
  console.log(`seed-hubs: articles ready (${inserted} inserted, ${starterArticles.length} total).`);
}

async function main() {
  const { db, close } = connect();
  try {
    await seedArticles(db);
  } finally {
    await close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
