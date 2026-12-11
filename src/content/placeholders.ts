/**
 * Centralized placeholder image registry for all public hub & detail views.
 *
 * Replace any external URL below — or simply attach a real uploaded media row
 * (`coverMediaId`) in `/admin/media` — to swap placeholder photography with
 * project-specific imagery without touching any UI component.
 */

export type HubModuleKey =
  | "articles"
  | "tutorials"
  | "courses"
  | "news"
  | "resources"
  | "research"
  | "projects";

export type JapanTabKey = "home" | HubModuleKey;

export interface PlaceholderSpec {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface ResolvedMedia {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly isPlaceholder: boolean;
}

const PHOTO = {
  solarGrid: {
    src: "https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Utility-scale solar photovoltaic array and energy storage grid infrastructure",
    width: 1200,
    height: 675,
  },
  solarEngineers: {
    src: "https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Clean energy power generation panels under daylight conditions",
    width: 1200,
    height: 675,
  },
  powerTransmission: {
    src: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "High-voltage transmission grid and renewable power distribution corridor",
    width: 1200,
    height: 675,
  },
  analyticsDashboard: {
    src: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Quantitative time-series charts and statistical telemetry visualizations",
    width: 1200,
    height: 675,
  },
  financialMetrics: {
    src: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Econometric forecasting curves and performance analytics report",
    width: 1200,
    height: 675,
  },
  pythonCode: {
    src: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Software workstation running Python machine learning pipelines",
    width: 1200,
    height: 675,
  },
  mlWorkstation: {
    src: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Close-up of clean code editor displaying analytical algorithms",
    width: 1200,
    height: 675,
  },
  aiNeural: {
    src: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Abstract computational intelligence and neural model representation",
    width: 1200,
    height: 675,
  },
  serverCluster: {
    src: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Enterprise database cluster and structured storage racks",
    width: 1200,
    height: 675,
  },
  roboticsCompute: {
    src: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Automated industrial hardware and applied AI research platform",
    width: 1200,
    height: 675,
  },
  terminalWorkspace: {
    src: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Structured source code syntax and systems development screen",
    width: 1200,
    height: 675,
  },
  devPair: {
    src: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Engineering workspace with notebook and technical reference material",
    width: 1200,
    height: 675,
  },
  architectureScreen: {
    src: "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Systems architecture terminal and network topology analysis",
    width: 1200,
    height: 675,
  },
} as const satisfies Record<string, PlaceholderSpec>;

export const JAPAN_TAB_BACKDROPS: Record<JapanTabKey, PlaceholderSpec> = {
  home: {
    src: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Chureito Pagoda overlooking snow-capped Mount Fuji at dawn in Japan",
    width: 1920,
    height: 1080,
  },
  articles: {
    src: "https://images.pexels.com/photos/33297792/pexels-photo-33297792/free-photo-of-majestic-senso-ji-temple-gate-in-tokyo.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Senso-ji Temple gate and traditional crimson lantern in Asakusa, Tokyo",
    width: 1920,
    height: 1080,
  },
  tutorials: {
    src: "https://images.pexels.com/photos/18008216/pexels-photo-18008216/free-photo-of-people-on-footpath-in-bamboo-forest.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Serene pathway winding through Arashiyama Bamboo Forest in Kyoto, Japan",
    width: 1920,
    height: 1080,
  },
  courses: {
    src: "https://images.pexels.com/photos/37746985/pexels-photo-37746985/free-photo-of-osaka-castle-in-spring-with-cityscape-background.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Historic Osaka Castle framing the surrounding spring cityscape in Japan",
    width: 1920,
    height: 1080,
  },
  news: {
    src: "https://images.pexels.com/photos/35324791/pexels-photo-35324791/free-photo-of-stunning-view-of-tokyo-skytree-against-blue-sky.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Tokyo Skytree rising above the modern Tokyo metropolitan skyline in Japan",
    width: 1920,
    height: 1080,
  },
  resources: {
    src: "https://images.pexels.com/photos/20693091/pexels-photo-20693091/free-photo-of-pillars-and-wall-of-fushimi-inari-taisha-in-japan.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Vermilion shrine pillars at Fushimi Inari Taisha in Kyoto, Japan",
    width: 1920,
    height: 1080,
  },
  projects: {
    src: "https://images.pexels.com/photos/35333669/pexels-photo-35333669/free-photo-of-chureito-pagoda-with-mount-fuji-at-sunset.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Chureito Pagoda silhouette with Mount Fuji at sunset twilight in Japan",
    width: 1920,
    height: 1080,
  },
  research: {
    src: "https://images.pexels.com/photos/40884563/pexels-photo-40884563/free-photo-of-torii-gates-at-fushimi-inari-shrine-in-kyoto.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Vermilion Torii gates leading up forested slopes at Fushimi Inari Shrine, Kyoto",
    width: 1920,
    height: 1080,
  },
} as const;

export const JAPAN_BACKDROPS: readonly PlaceholderSpec[] = [
  JAPAN_TAB_BACKDROPS.home,
  JAPAN_TAB_BACKDROPS.articles,
  JAPAN_TAB_BACKDROPS.projects,
  {
    src: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Traditional Japanese temple surrounded by seasonal cherry blossoms",
    width: 1920,
    height: 1080,
  },
] as const;

export const PLACEHOLDER_IMAGES: Record<
  HubModuleKey,
  {
    readonly fallback: PlaceholderSpec;
    readonly byKey: Record<string, PlaceholderSpec>;
  }
> = {
  articles: {
    fallback: PHOTO.mlWorkstation,
    byKey: {
      "longitudinal-bess-scada-telemetry-analytics": PHOTO.solarGrid,
      "energy-storage-bess": PHOTO.solarGrid,
      "hybrid-xgboost-lstm-sarimax-inflation-forecasting": PHOTO.analyticsDashboard,
      "time-series-econometrics": PHOTO.analyticsDashboard,
      "production-feature-engineering-hydro-wind-forecasting": PHOTO.aiNeural,
      "machine-learning-ai": PHOTO.aiNeural,
      "designing-high-throughput-postgres-timeseries-schemas": PHOTO.serverCluster,
      "data-engineering": PHOTO.serverCluster,
    },
  },
  tutorials: {
    fallback: PHOTO.pythonCode,
    byKey: {
      "python-data-science": PHOTO.pythonCode,
      "time-series-forecasting": PHOTO.financialMetrics,
      "scada-bess-analytics": PHOTO.solarEngineers,
    },
  },
  courses: {
    fallback: PHOTO.devPair,
    byKey: {
      "bess-analytics-ems-engineering": PHOTO.powerTransmission,
      "hybrid-time-series-forecasting-python": PHOTO.analyticsDashboard,
    },
  },
  news: {
    fallback: PHOTO.aiNeural,
    byKey: {
      "artificial-intelligence": PHOTO.aiNeural,
      "energy-storage": PHOTO.solarGrid,
      "software-engineering": PHOTO.terminalWorkspace,
    },
  },
  resources: {
    fallback: PHOTO.terminalWorkspace,
    byKey: {
      cheatsheet: PHOTO.mlWorkstation,
      dataset: PHOTO.analyticsDashboard,
      book: PHOTO.devPair,
      tool: PHOTO.architectureScreen,
    },
  },
  research: {
    fallback: PHOTO.roboticsCompute,
    byKey: {
      "longitudinal-degradation-modeling-utility-scale-lfp-bess": PHOTO.solarGrid,
      "hybrid-econometric-deep-learning-inflation-cambodia": PHOTO.financialMetrics,
      "energy-storage-bess": PHOTO.solarEngineers,
    },
  },
  projects: {
    fallback: PHOTO.architectureScreen,
    byKey: {},
  },
};

export function resolveMediaAsset(
  coverUrl: string | null | undefined,
  moduleKey: HubModuleKey,
  keys: readonly (string | null | undefined)[],
  explicitAlt?: string | null,
): ResolvedMedia {
  const pool = PLACEHOLDER_IMAGES[moduleKey];
  let chosen: PlaceholderSpec = pool.fallback;

  for (const rawKey of keys) {
    if (!rawKey) continue;
    const norm = rawKey.toLowerCase().trim();
    if (pool.byKey[norm]) {
      chosen = pool.byKey[norm];
      break;
    }
    const partial = Object.entries(pool.byKey).find(([k]) => norm.includes(k));
    if (partial) {
      chosen = partial[1];
      break;
    }
  }

  if (coverUrl) {
    return {
      src: coverUrl,
      alt: explicitAlt || chosen.alt,
      width: chosen.width,
      height: chosen.height,
      isPlaceholder: false,
    };
  }

  return {
    src: chosen.src,
    alt: explicitAlt || chosen.alt,
    width: chosen.width,
    height: chosen.height,
    isPlaceholder: true,
  };
}
