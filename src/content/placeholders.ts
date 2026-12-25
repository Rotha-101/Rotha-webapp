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
  // Dedicated unique tutorial card previews (not reused by other hubs)
  tutorialDataSecurity: {
    src: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Cybersecurity monitoring workstation displaying encryption and network defense tools",
    width: 1200,
    height: 675,
  },
  tutorialDataWarehouse: {
    src: "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Enterprise data warehouse server racks illuminated inside a structured data center",
    width: 1200,
    height: 675,
  },
  tutorialMachineLearning: {
    src: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Artificial intelligence and machine learning computational visual concept",
    width: 1200,
    height: 675,
  },
  tutorialDataEngineering: {
    src: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Data engineering workspace with dual screens running pipeline code and scripts",
    width: 1200,
    height: 675,
  },
  tutorialComputerFoundation: {
    src: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Close-up of a computer motherboard circuit board and hardware components",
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
    src: "https://images.pexels.com/photos/36717832/pexels-photo-36717832/free-photo-of-scenic-view-of-kiyomizu-dera-temple-in-kyoto.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Kiyomizu-dera Temple and vermilion pagoda overlooking misty hillsides in Kyoto, Japan",
    width: 1920,
    height: 1080,
  },
  tutorials: {
    src: "https://images.pexels.com/photos/2187605/pexels-photo-2187605.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Misty historic Edo-period wooden rooftops and stone pathway in mountain Japan",
    width: 1920,
    height: 1080,
  },
  courses: {
    src: "https://images.pexels.com/photos/1829980/pexels-photo-1829980.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Matsumoto Castle reflected cleanly in tranquil water under crisp clouds, Japan",
    width: 1920,
    height: 1080,
  },
  news: {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/91/Todai-ji.jpg",
    alt: "Todai-ji Great Buddha Hall surrounded by lush green lawns and forested hills in Nara, Japan",
    width: 1920,
    height: 1080,
  },
  resources: {
    src: "https://images.pexels.com/photos/35405502/pexels-photo-35405502/free-photo-of-byodo-in-temple-reflection-in-uji-kyoto.jpeg?auto=compress&cs=tinysrgb&w=1920",
    alt: "Byodo-in Temple and Phoenix Hall reflected in a quiet pond in Uji, Kyoto",
    width: 1920,
    height: 1080,
  },
  projects: {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Itsukushima_Gate.jpg",
    alt: "Floating crimson O-Torii gate of Itsukushima Shrine on calm Seto Inland Sea waters, Miyajima",
    width: 1920,
    height: 1280,
  },
  research: {
    src: "https://upload.wikimedia.org/wikipedia/commons/8/84/Sensoji_at_night.JPG",
    alt: "Senso-ji Temple Main Hall and Five-Story Pagoda illuminated at night in Tokyo, Japan",
    width: 1920,
    height: 1264,
  },
} as const;

export const JAPAN_BACKDROPS: readonly PlaceholderSpec[] = [
  JAPAN_TAB_BACKDROPS.home,
  JAPAN_TAB_BACKDROPS.articles,
  JAPAN_TAB_BACKDROPS.projects,
  JAPAN_TAB_BACKDROPS.resources,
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
      "data-security-master-doc": PHOTO.tutorialDataSecurity,
      "data-security": PHOTO.tutorialDataSecurity,
      "data-warehouse-master-doc": PHOTO.tutorialDataWarehouse,
      "data-warehouse": PHOTO.tutorialDataWarehouse,
      "machine-learning-models-master-doc": PHOTO.tutorialMachineLearning,
      "machine-learning": PHOTO.tutorialMachineLearning,
      "master-data-engineer": PHOTO.tutorialDataEngineering,
      "data-engineering": PHOTO.tutorialDataEngineering,
      "foundation-of-computer": PHOTO.tutorialComputerFoundation,
      "computer-science": PHOTO.tutorialComputerFoundation,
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

/**
 * Home hero slideshow, in pager order (01–05). Slide 01 is the LCP image and
 * the only one fetched eagerly; the others crossfade in from the island.
 */
export const HERO_SLIDES: readonly PlaceholderSpec[] = [
  JAPAN_TAB_BACKDROPS.home,
  JAPAN_TAB_BACKDROPS.projects,
  JAPAN_TAB_BACKDROPS.articles,
  JAPAN_TAB_BACKDROPS.courses,
  JAPAN_TAB_BACKDROPS.research,
] as const;

/**
 * Highland landscape backdrop behind the home contact banner. Served from
 * `public/images/contact-backdrop.jpg` and resized per viewport by next/image.
 */
export const HOME_CTA_BACKDROP: PlaceholderSpec = {
  src: "/images/contact-backdrop.jpg",
  alt: "Green mountain meadow with wildflowers overlooking misty ridges at sunrise",
  width: 2048,
  height: 1215,
};
