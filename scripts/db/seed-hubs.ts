import { and, eq } from "drizzle-orm";

import * as t from "@/lib/db/schema";

import { connect } from "./connect";

type Db = ReturnType<typeof connect>["db"];

async function seedArticles(db: Db) {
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
  console.log(`seed-hubs: articles ready (${inserted} inserted).`);
}

async function ensureChapterWithLessons(
  db: Db,
  tutorialId: string,
  chapterSpec: {
    title: string;
    description: string;
    sortOrder: number;
    lessons: Array<{
      title: string;
      slug: string;
      content: string;
      codeSnippet?: string;
      language?: string;
      expectedOutput?: string;
      quiz?: Array<{
        question: string;
        options: string[];
        answerIndex: number;
        explanation: string;
      }>;
      sortOrder: number;
    }>;
  },
) {
  let [chapter] = await db
    .select()
    .from(t.tutorialChapters)
    .where(
      and(
        eq(t.tutorialChapters.tutorialId, tutorialId),
        eq(t.tutorialChapters.title, chapterSpec.title),
      ),
    );

  if (!chapter) {
    [chapter] = await db
      .insert(t.tutorialChapters)
      .values({
        tutorialId,
        title: chapterSpec.title,
        description: chapterSpec.description,
        sortOrder: chapterSpec.sortOrder,
      })
      .returning();
  }

  for (const l of chapterSpec.lessons) {
    const existingLesson = await db
      .select({ id: t.tutorialLessons.id })
      .from(t.tutorialLessons)
      .where(
        and(
          eq(t.tutorialLessons.chapterId, chapter.id),
          eq(t.tutorialLessons.slug, l.slug),
        ),
      );
    if (existingLesson.length === 0) {
      await db.insert(t.tutorialLessons).values({
        chapterId: chapter.id,
        title: l.title,
        slug: l.slug,
        content: l.content,
        codeSnippet: l.codeSnippet ?? null,
        language: l.language ?? "python",
        expectedOutput: l.expectedOutput ?? null,
        isInteractive: true,
        quiz: l.quiz ?? null,
        sortOrder: l.sortOrder,
        status: "published",
      });
    }
  }
}

async function seedTutorials(db: Db) {
  // Ensure 3rd tutorial track exists
  const bemsSlug = "scada-bess-analytics";
  let [bessTut] = await db
    .select()
    .from(t.tutorials)
    .where(eq(t.tutorials.slug, bemsSlug));

  if (!bessTut) {
    [bessTut] = await db
      .insert(t.tutorials)
      .values({
        title: "SCADA & BESS Telemetry Analytics",
        slug: bemsSlug,
        description:
          "Process industrial inverter streams, compute C-rate and SOC efficiency bounds, and surface cell thermal anomalies step by step.",
        category: "Energy Systems",
        icon: "LineChart",
        difficulty: "advanced",
        status: "published",
        sortOrder: 3,
      })
      .returning();
  }

  // Fill lessons on existing tutorials too
  const [pyTut] = await db
    .select()
    .from(t.tutorials)
    .where(eq(t.tutorials.slug, "python-data-science"));

  if (pyTut) {
    await ensureChapterWithLessons(db, pyTut.id, {
      title: "2. Pandas Data Analysis",
      description: "Resampling, window aggregations, and missing-value hygiene.",
      sortOrder: 2,
      lessons: [
        {
          title: "Time-Indexed DataFrames & Resampling",
          slug: "pandas-resampling",
          sortOrder: 1,
          content:
            "Convert raw UTC telemetry timestamps into a DateTimeIndex so `.resample('15min')` computes clean interval averages without manual loops.",
          codeSnippet: `import pandas as pd

df = pd.DataFrame({
    "ts": pd.date_range("2026-01-01", periods=6, freq="5min"),
    "power_mw": [12.4, 13.1, 14.0, 18.2, 17.6, 16.9],
}).set_index("ts")

resampled = df.resample("15min").mean()
print(resampled.round(2))`,
          expectedOutput: `                     power_mw
ts                           
2026-01-01 00:00:00     13.17
2026-01-01 00:15:00     17.57`,
          quiz: [
            {
              question: "Which index type is required before calling df.resample('15min')?",
              options: ["RangeIndex", "DatetimeIndex / TimedeltaIndex", "MultiIndex of strings"],
              answerIndex: 1,
              explanation: "Pandas resample aggregates along time-aware indexes like DatetimeIndex.",
            },
          ],
        },
      ],
    });

    await ensureChapterWithLessons(db, pyTut.id, {
      title: "3. Model Training with Scikit-Learn",
      description: "Leak-free pipelines and cross-validation.",
      sortOrder: 3,
      lessons: [
        {
          title: "Building a Leak-Free Pipeline",
          slug: "sklearn-pipeline",
          sortOrder: 1,
          content:
            "Wrapping scaling and estimators inside `make_pipeline` ensures fitted statistics never leak across validation folds.",
          codeSnippet: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge

pipe = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
print(pipe.named_steps.keys())`,
          expectedOutput: `dict_keys(['standardscaler', 'ridge'])`,
        },
      ],
    });
  }

  const [tsTut] = await db
    .select()
    .from(t.tutorials)
    .where(eq(t.tutorials.slug, "time-series-forecasting"));

  if (tsTut) {
    await ensureChapterWithLessons(db, tsTut.id, {
      title: "1. Stationarity & Differencing",
      description: "ADF testing, lag plots, and seasonal decomposition.",
      sortOrder: 1,
      lessons: [
        {
          title: "Testing Stationarity with Augmented Dickey-Fuller",
          slug: "adf-stationarity-test",
          sortOrder: 1,
          content:
            "Before fitting ARIMA or SARIMAX models, test whether mean and variance remain stationary across time using `adfuller`.",
          codeSnippet: `from statsmodels.tsa.stattools import adfuller
import numpy as np

rng = np.random.default_rng(42)
stationary = rng.normal(0, 1, 120)
stat, pval, *_ = adfuller(stationary)
print(f"ADF={stat:.2f}, p={pval:.4f}")`,
          expectedOutput: `ADF=-10.89, p=0.0000`,
          quiz: [
            {
              question: "What does a small p-value (< 0.05) indicate in the ADF test?",
              options: [
                "Strong evidence against a unit root (series is stationary)",
                "The series definitely contains a quadratic trend",
                "Seasonal frequency equals 12",
              ],
              answerIndex: 0,
              explanation: "Rejecting the ADF null hypothesis indicates the series does not have a unit root.",
            },
          ],
        },
      ],
    });
  }

  await ensureChapterWithLessons(db, bessTut.id, {
    title: "1. SCADA Signal Parsing & Cycle Metrics",
    description: "Computing C-rate, round-trip efficiency, and thermal spread.",
    sortOrder: 1,
    lessons: [
      {
        title: "Calculating Instantaneous C-Rate & Cell Delta",
        slug: "bess-crate-cell-delta",
        sortOrder: 1,
        content:
          "Track rack stress by computing normalized charge/discharge C-rates alongside voltage spread across modules.",
        codeSnippet: `import pandas as pd

frame = pd.DataFrame({
    "power_mw": [10.0, -15.0],
    "v_max": [3.342, 3.218],
    "v_min": [3.331, 3.195],
})
frame["c_rate"] = frame["power_mw"] / 40.0
frame["delta_mv"] = (frame["v_max"] - frame["v_min"]) * 1000
print(frame[["c_rate", "delta_mv"]])`,
        expectedOutput: `   c_rate  delta_mv
0   0.250      11.0
1  -0.375      23.0`,
      },
    ],
  });

  console.log("seed-hubs: tutorials & lessons ready.");
}

async function seedCourses(db: Db) {
  const specs = [
    {
      course: {
        title: "Utility-Scale BESS Analytics & EMS Engineering",
        slug: "bess-analytics-ems-engineering",
        description:
          "End-to-end applied engineering curriculum covering 1-second SCADA ingestion, Rainflow cycle counting, State-of-Health degradation tracking, and NCC grid dispatch compliance.",
        instructorName: "Chea Rotha",
        instructorTitle: "Data Scientist & BESS Telemetry Engineer",
        difficulty: "advanced" as const,
        estimatedDuration: "6 hours · 2 Modules",
        category: "Energy Storage & BESS",
        prerequisites: [
          "Working fluency in Python and Pandas DataFrames",
          "Basic familiarity with grid power conventions (MW, MVAR, Hz)",
        ],
        objectives: [
          "Validate noisy high-frequency Modbus & OPC-UA SCADA telemetry streams",
          "Compute Coulomb-counted SOC efficiency and equivalent full cycles (EFC)",
          "Detect inverter thermal skew and cell-level voltage divergence early",
        ],
        featured: true,
        status: "published" as const,
        sortOrder: 1,
      },
      chapters: [
        {
          title: "Module 1 — SCADA Telemetry Architecture",
          description: "Ingestion schemas, clock drift alignment, and quality flags.",
          sortOrder: 1,
          lessons: [
            {
              title: "EMS Signal Taxonomy & Physical Bounds",
              slug: "ems-signal-taxonomy",
              durationMinutes: 18,
              language: "python",
              content:
                "Every utility-scale BESS installation groups measurements into PCS inverter channels, BMS cell strings, and thermal HVAC nodes. Establishing strict physical bounds catches frozen sensors before KPI rollups corrupt.",
              codeSnippet: `BOUNDS = {"soc_pct": (0.0, 100.0), "freq_hz": (47.0, 53.0)}
def within_bounds(val, key):
    lo, hi = BOUNDS[key]
    return lo <= val <= hi`,
              exercisePrompt:
                "Extend BOUNDS with max_cell_v (2.5V–3.65V for LFP) and count out-of-range telemetry rows over a sample day.",
              quiz: [
                {
                  question: "Why check sensor monotonicity prior to Rainflow counting?",
                  options: [
                    "Duplicate or backwards timestamps create phantom half-cycles",
                    "It speeds up JSON parsing",
                    "Inverters only report active power in descending order",
                  ],
                  answerIndex: 0,
                  explanation: "Unsorted timestamps artificially reverse SOC deltas, overstating cycling stress.",
                },
              ],
              sortOrder: 1,
            },
            {
              title: "NCC Dispatch Ramp Compliance Auditing",
              slug: "ncc-dispatch-compliance",
              durationMinutes: 22,
              language: "python",
              content:
                "Correlating National Control Center AGC/dispatch setpoints against measured plant MW reveals latency, deadband hysteresis, and inverter clipping events.",
              codeSnippet: `compliance_error_mw = abs(measured_mw - setpoint_mw)
compliance_rate = (compliance_error_mw <= 0.5).mean() * 100`,
              exercisePrompt:
                "Compute 5-minute dispatch compliance rates excluding planned maintenance blocks.",
              sortOrder: 2,
            },
          ],
        },
        {
          title: "Module 2 — Degradation & Cycle Health",
          description: "Quantifying LFP capacity fade under tropical dispatch.",
          sortOrder: 2,
          lessons: [
            {
              title: "Rainflow Cycle Counting & Equivalent Full Cycles",
              slug: "rainflow-efc-estimation",
              durationMinutes: 25,
              language: "python",
              content:
                "Partial charge-discharge swings stress cells differently depending on depth of discharge (DOD) and cell temperature. Translating irregular SOC profiles into EFC normalizes asset wear.",
              codeSnippet: `def approx_efc(soc_series):
    diffs = soc_series.diff().abs().fillna(0.0)
    return diffs.sum() / 200.0`,
              exercisePrompt:
                "Compare half-cycle throughput during morning solar smoothing vs evening peak discharge.",
              sortOrder: 1,
            },
          ],
        },
      ],
    },
    {
      course: {
        title: "Applied Hybrid Time-Series Forecasting in Python",
        slug: "hybrid-time-series-forecasting-python",
        description:
          "Design production macroeconomic and energy load forecasters uniting classical SARIMAX econometrics with XGBoost residual trees and PyTorch sequence networks.",
        instructorName: "Chea Rotha",
        instructorTitle: "Applied Mathematics & Statistics Engineer",
        difficulty: "intermediate" as const,
        estimatedDuration: "5 hours · 2 Modules",
        category: "Machine Learning & Econometrics",
        prerequisites: [
          "Foundational statistics and regression concepts",
          "Familiarity with scikit-learn or pandas",
        ],
        objectives: [
          "Run expanding-window temporal cross-validation without leakage",
          "Combine SARIMAX seasonal baselines with XGBoost residual correction",
          "Evaluate calibration intervals via RMSE, MAE, and directional hit-rate",
        ],
        featured: false,
        status: "published" as const,
        sortOrder: 2,
      },
      chapters: [
        {
          title: "Module 1 — Temporal Splits & Structural Baselines",
          description: "Avoiding data leakage and decomposing trend/seasonality.",
          sortOrder: 1,
          lessons: [
            {
              title: "Walk-Forward Validation with TimeSeriesSplit",
              slug: "walk-forward-validation",
              durationMinutes: 16,
              language: "python",
              content:
                "Random shuffling leaks future macro shocks into training folds. Walk-forward validation mirrors real deployment horizons accurately.",
              codeSnippet: `from sklearn.model_selection import TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=5)
for train_idx, test_idx in tscv.split(X):
    pass`,
              exercisePrompt:
                "Plot per-fold RMSE across 5 expanding windows during a high-volatility commodity period.",
              sortOrder: 1,
            },
          ],
        },
      ],
    },
  ];

  let inserted = 0;
  for (const spec of specs) {
    let [course] = await db
      .select()
      .from(t.courses)
      .where(eq(t.courses.slug, spec.course.slug));
    if (!course) {
      [course] = await db.insert(t.courses).values(spec.course).returning();
      inserted++;
    }
    for (const ch of spec.chapters) {
      let [chapter] = await db
        .select()
        .from(t.courseChapters)
        .where(
          and(
            eq(t.courseChapters.courseId, course.id),
            eq(t.courseChapters.title, ch.title),
          ),
        );
      if (!chapter) {
        [chapter] = await db
          .insert(t.courseChapters)
          .values({
            courseId: course.id,
            title: ch.title,
            description: ch.description,
            sortOrder: ch.sortOrder,
          })
          .returning();
      }
      for (const l of ch.lessons) {
        const existingL = await db
          .select({ id: t.courseLessons.id })
          .from(t.courseLessons)
          .where(
            and(
              eq(t.courseLessons.chapterId, chapter.id),
              eq(t.courseLessons.slug, l.slug),
            ),
          );
        if (existingL.length === 0) {
          await db.insert(t.courseLessons).values({
            chapterId: chapter.id,
            title: l.title,
            slug: l.slug,
            content: l.content,
            durationMinutes: l.durationMinutes,
            codeSnippet: l.codeSnippet,
            language: l.language,
            exercisePrompt: l.exercisePrompt,
            quiz: "quiz" in l ? l.quiz : null,
            sortOrder: l.sortOrder,
            status: "published",
          });
        }
      }
    }
  }
  console.log(`seed-hubs: courses ready (${inserted} inserted, ${specs.length} total).`);
}

async function seedNews(db: Db) {
  const items: (typeof t.techNews.$inferInsert)[] = [
    {
      title: "Grid-Forming LFP Storage Accelerates Solar Curtailment Recovery in ASEAN",
      slug: "grid-forming-lfp-storage-asean-dispatch",
      summary:
        "How fast-responding virtual synchronous inverters paired with 1-second SCADA analytics stabilize regional grid frequency during cloud-transient ramps.",
      category: "Battery Energy Storage",
      sourceName: "ASEAN Energy Grid Review",
      sourceUrl: "https://iea.org/reports",
      isCuratedSummary: true,
      featured: true,
      status: "published",
      publishedAt: new Date("2026-11-28T07:00:00Z"),
      content: `Utility operators across Southeast Asia are increasingly pairing utility-scale solar PV plants with grid-forming Lithium Iron Phosphate (LFP) Battery Energy Storage Systems to curb midday curtailment and provide sub-second inertia.

## Why Telemetry Granularity Matters
Traditional 15-minute utility meters mask rapid inverter frequency excursions. High-resolution SCADA polling coupled with real-time SOC headroom forecasting enables control centers to dispatch storage assets without breaching thermal safety envelopes.

## Practical Takeaway
- Co-located EMS optimization extends inverter life by preventing deep emergency cycling.
- Automated state-of-health regression provides maintenance crews weeks of lead time before cell rack imbalance impacts dispatch contracts.`,
    },
    {
      title: "Conformal Prediction Intervals Gain Traction in Foundation Time-Series Models",
      slug: "conformal-prediction-foundation-time-series",
      summary:
        "Quantile calibration and distribution-free uncertainty wrappers are turning black-box sequence forecasters into auditable decision tools for operations teams.",
      category: "Artificial Intelligence",
      sourceName: "NeurIPS Applied ML Track",
      sourceUrl: "https://neurips.cc",
      isCuratedSummary: true,
      featured: false,
      status: "published",
      publishedAt: new Date("2026-11-12T07:00:00Z"),
      content: `Point forecasts rarely tell the whole risk story in grid load or macroeconomic planning. Recent production benchmarks highlight conformalized quantile regression as a lightweight layer that guarantees empirical coverage over shifting seasonal windows.

## Engineering Highlights
- Requires zero retraining of underlying XGBoost or transformer forecasters.
- Adapts dynamically to structural volatility spikes using online residual weights.`,
    },
    {
      title: "PostgreSQL 18 Async I/O & Time-Series Compression Benchmarks",
      slug: "postgres-18-async-io-timeseries-benchmarks",
      summary:
        "Sequential scan throughput improvements and tighter BRIN summaries strengthen single-engine PostgreSQL for analytical telemetry apps.",
      category: "Software Engineering",
      sourceName: "PostgreSQL Release Notes",
      sourceUrl: "https://www.postgresql.org/docs/",
      isCuratedSummary: true,
      featured: false,
      status: "published",
      publishedAt: new Date("2026-10-19T07:00:00Z"),
      content: `Asynchronous disk I/O streams paired with columnar-friendly BRIN summaries let engineering teams consolidate transactional CMS metadata and analytical telemetry in a single Postgres instance.

## Takeaways for Full-Stack Data Engineers
- Simpler operational footprint with zero extra distributed coordinator nodes.
- Faster cold reads on historical SCADA tables without bloating B-tree RAM.`,
    },
    {
      title: "Edge-Side Python Quantile Models for Rural Agrometeorological Planning",
      slug: "edge-python-crop-yield-agrometeorological-planning",
      summary:
        "Combining open Sentinel satellite NDVI indices with lightweight gradient-boosted ensembles for localized yield risk advisories.",
      category: "Artificial Intelligence",
      sourceName: "Computational Agriculture Notes",
      sourceUrl: "https://scikit-learn.org",
      isCuratedSummary: true,
      featured: false,
      status: "published",
      publishedAt: new Date("2026-09-30T07:00:00Z"),
      content: `Lightweight tree ensembles calibrated on localized rainfall gauges and multi-spectral satellite vegetation bands give agronomists fast offline crop forecasts on modest hardware.

## Field Adoption Notes
- Compact ONNX exports run inference in milliseconds on standard laptops.
- Feature importance explanations build farmer and policymaker trust.`,
    },
  ];

  let inserted = 0;
  for (const item of items) {
    const existing = await db
      .select({ id: t.techNews.id })
      .from(t.techNews)
      .where(eq(t.techNews.slug, item.slug));
    if (existing.length === 0) {
      await db.insert(t.techNews).values(item);
      inserted++;
    }
  }
  console.log(`seed-hubs: tech_news ready (${inserted} inserted).`);
}

async function seedResources(db: Db) {
  const existing = await db.select({ id: t.learningResources.id }).from(t.learningResources);
  if (existing.length > 0) {
    console.log(`seed-hubs: learning_resources already seeded (${existing.length}).`);
    return;
  }

  const items: (typeof t.learningResources.$inferInsert)[] = [
    {
      title: "Pandas & NumPy Time-Series Cheatsheet",
      description:
        "Concise reference covering resampling, rolling causal windows, timezone localization, and vectorized slicing for high-frequency telemetry.",
      category: "cheatsheet",
      url: "https://pandas.pydata.org/docs/user_guide/timeseries.html",
      isFree: true,
      sortOrder: 1,
    },
    {
      title: "Open Power System Data — Grid & Renewable Generation",
      description:
        "Curated European and global grid load, solar/wind generation, and storage benchmark datasets formatted cleanly for forecasting experiments.",
      category: "dataset",
      url: "https://open-power-system-data.org/",
      isFree: true,
      sortOrder: 2,
    },
    {
      title: "Forecasting: Principles and Practice (Hyndman & Athanasopoulos)",
      description:
        "Authoritative textbook on exponential smoothing, ARIMA/SARIMAX, hierarchical forecasting, and cross-validation accuracy metrics.",
      category: "book",
      url: "https://otexts.com/fpp3/",
      isFree: true,
      sortOrder: 3,
    },
    {
      title: "Scikit-Learn Model Evaluation & Pipeline Guide",
      description:
        "Reference patterns for TimeSeriesSplit, ColumnTransformer, hyperparameter search, and leak-free preprocessing pipelines.",
      category: "cheatsheet",
      url: "https://scikit-learn.org/stable/modules/cross_validation.html",
      isFree: true,
      sortOrder: 4,
    },
    {
      title: "Statsmodels Econometric & State-Space Toolkit",
      description:
        "Production library for SARIMAX, VAR, ADF/KPSS stationarity diagnostics, and confidence interval estimation in Python.",
      category: "tool",
      url: "https://www.statsmodels.org/stable/index.html",
      isFree: true,
      sortOrder: 5,
    },
    {
      title: "World Bank Microdata & Macroeconomic Indicators API",
      description:
        "Programmatic CPI, commodity index, and regional macroeconomic development datasets ideal for multivariate econometric benchmarks.",
      category: "dataset",
      url: "https://data.worldbank.org/",
      isFree: true,
      sortOrder: 6,
    },
  ];

  await db.insert(t.learningResources).values(items);
  console.log(`seed-hubs: learning_resources ready (${items.length} inserted).`);
}

async function main() {
  const { db, close } = connect();
  try {
    await seedArticles(db);
    await seedTutorials(db);
    await seedCourses(db);
    await seedNews(db);
    await seedResources(db);
  } finally {
    await close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
