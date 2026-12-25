import {
  HERO_SLIDES,
  HOME_CTA_BACKDROP,
  JAPAN_TAB_BACKDROPS,
} from "@/content/placeholders";
import type {
  HubHeadersSettings,
  HubHeaderSetting,
  SiteAppearanceSettings,
} from "@/lib/cms/settings-types";

export const DEFAULT_HUB_HEADERS: HubHeadersSettings = {
  articles: {
    eyebrow: "Articles",
    eyebrowKm: "អត្ថបទ",
    title: "Knowledge Hub & Field Notes",
    titleKm: "មជ្ឈមណ្ឌលចំណេះដឹង និងកំណត់ត្រាបច្ចេកទេស",
    summary:
      "Browse and filter field notes across utility battery telemetry, econometric forecasting, machine learning, and data architecture.",
    summaryKm:
      "រុករក និងត្រងកំណត់ត្រាបច្ចេកទេសអំពីប្រព័ន្ធផ្ទុកថាមពល BESS ការព្យាករណ៍សេដ្ឋមាត្រ ម៉ាស៊ីនរៀន និងស្ថាបត្យកម្មទិន្នន័យ។",
  },
  tutorials: {
    eyebrow: "Tutorials",
    eyebrowKm: "មេរៀនអនុវត្ត",
    title: "Practical Interactive Tracks",
    titleKm: "វគ្គសិក្សាអន្តរកម្មជាក់ស្តែង",
    summary:
      "Self-paced technical handbooks organized by discipline—Data Science and Computer Science—with chapter-by-chapter progress, diagrams, equations, and checklists.",
    summaryKm:
      "សៀវភៅណែនាំបច្ចេកទេសរៀបចំតាមវិស័យ—វិទ្យាសាស្ត្រទិន្នន័យ និងវិទ្យាសាស្ត្រកុំព្យូទ័រ—មានវឌ្ឍនភាពតាមជំពូក ដ្យាក្រាម សមីការ និងបញ្ជីត្រួតពិនិត្យ។",
  },
  news: {
    eyebrow: "News",
    eyebrowKm: "ព័ត៌មានបច្ចេកវិទ្យា",
    title: "Technology News & Energy Innovations",
    titleKm: "ព័ត៌មានបច្ចេកវិទ្យា និងនវានុវត្តន៍ថាមពល",
    summary:
      "Curated summaries and engineering takeaways covering grid-forming energy storage, machine learning reliability, and analytical databases.",
    summaryKm:
      "សេចក្តីសង្ខេប និងការវិភាគវិស្វកម្មស្តីពីប្រព័ន្ធផ្ទុកថាមពល ភាពជឿជាក់នៃម៉ាស៊ីនរៀន និងមូលដ្ឋានទិន្នន័យវិភាគ។",
  },
  resources: {
    eyebrow: "Resources",
    eyebrowKm: "ធនធានសិក្សា",
    title: "Developer & Data Scientist Resources",
    titleKm: "ធនធានសម្រាប់អ្នកអភិវឌ្ឍន៍ និងអ្នកវិទ្យាសាស្ត្រទិន្នន័យ",
    summary:
      "A vetted index of high-utility cheatsheets, global energy and macro datasets, quantitative textbooks, and modeling toolkits.",
    summaryKm:
      "បញ្ជីធនធានជ្រើសរើសរួមមាន សន្លឹកសង្ខេប ទិន្នន័យថាមពល និងម៉ាក្រូសេដ្ឋកិច្ច សៀវភៅសិក្សា និងឧបករណ៍វិភាគ។",
  },
  projects: {
    eyebrow: "Projects",
    eyebrowKm: "គម្រោង",
    title: "Selected Projects & Case Studies.",
    titleKm: "គម្រោង និងករណីសិក្សាជ្រើសរើស",
    summary:
      "Selected engineering case studies spanning energy storage telemetry, forecasting models, and analytics platforms.",
    summaryKm:
      "ករណីសិក្សាវិស្វកម្មរួមមាន ប្រព័ន្ធតាមដានទិន្នន័យ BESS ម៉ូដែលព្យាករណ៍ និងវេទិកាវិភាគទិន្នន័យ។",
  },
  research: {
    eyebrow: "Research",
    eyebrowKm: "ការស្រាវជ្រាវ",
    title: "Research Publications & Engineering Studies",
    titleKm: "ការបោះពុម្ពផ្សាយស្រាវជ្រាវ និងការសិក្សាវិស្វកម្ម",
    summary:
      "Empirical investigations into high-frequency LFP battery degradation dynamics, hybrid macroeconomic forecasting, and geospatial machine learning.",
    summaryKm:
      "ការសិក្សាបែបវិទ្យាសាស្ត្រស្តីពីការធ្លាក់ចុះគុណភាពថ្ម LFP ការព្យាករណ៍ម៉ាក្រូសេដ្ឋកិច្ចកូនកាត់ និងម៉ាស៊ីនរៀនភូមិសាស្ត្រ។",
  },
};

function mergeHubHeader(
  saved: Partial<HubHeaderSetting> | undefined,
  fallback: HubHeaderSetting,
): HubHeaderSetting {
  return {
    eyebrow: saved?.eyebrow || fallback.eyebrow,
    eyebrowKm: saved?.eyebrowKm ?? fallback.eyebrowKm,
    title: saved?.title || fallback.title,
    titleKm: saved?.titleKm ?? fallback.titleKm,
    summary: saved?.summary || fallback.summary,
    summaryKm: saved?.summaryKm ?? fallback.summaryKm,
  };
}

export const DEFAULT_APPEARANCE: SiteAppearanceSettings = {
  heroFirstNameEn: "Chea",
  heroLastNameEn: "Rotha",
  heroFirstNameKm: "ជា",
  heroLastNameKm: "រដ្ឋា",
  cvLabel: "Download CV",
  cvHref: "/files/chea-rotha-cv.pdf",
  ctaLabel: "Let's talk",
  ctaHref: "#contact",
  sectionVisibility: {
    work: true,
    services: true,
    about: true,
    stack: true,
    experience: true,
    testimonials: true,
    contact: true,
  },
  heroSlides: HERO_SLIDES.map((s) => ({ src: s.src, alt: s.alt })),
  pageBackdrops: {
    cta: HOME_CTA_BACKDROP.src,
    articles: JAPAN_TAB_BACKDROPS.articles.src,
    tutorials: JAPAN_TAB_BACKDROPS.tutorials.src,
    news: JAPAN_TAB_BACKDROPS.news.src,
    resources: JAPAN_TAB_BACKDROPS.resources.src,
    projects: JAPAN_TAB_BACKDROPS.projects.src,
    research: JAPAN_TAB_BACKDROPS.research.src,
  },
  hubHeaders: DEFAULT_HUB_HEADERS,
};

export function resolveAppearance(
  saved: Partial<SiteAppearanceSettings> | null | undefined,
): SiteAppearanceSettings & { readonly hubHeaders: HubHeadersSettings } {
  if (!saved) {
    return { ...DEFAULT_APPEARANCE, hubHeaders: DEFAULT_HUB_HEADERS };
  }
  return {
    heroFirstNameEn: saved.heroFirstNameEn || DEFAULT_APPEARANCE.heroFirstNameEn,
    heroLastNameEn: saved.heroLastNameEn || DEFAULT_APPEARANCE.heroLastNameEn,
    heroFirstNameKm: saved.heroFirstNameKm || DEFAULT_APPEARANCE.heroFirstNameKm,
    heroLastNameKm: saved.heroLastNameKm || DEFAULT_APPEARANCE.heroLastNameKm,
    cvLabel: saved.cvLabel || DEFAULT_APPEARANCE.cvLabel,
    cvHref: saved.cvHref || DEFAULT_APPEARANCE.cvHref,
    ctaLabel: saved.ctaLabel || DEFAULT_APPEARANCE.ctaLabel,
    ctaHref: saved.ctaHref || DEFAULT_APPEARANCE.ctaHref,
    sectionVisibility: {
      work: saved.sectionVisibility?.work ?? true,
      services: saved.sectionVisibility?.services ?? true,
      about: saved.sectionVisibility?.about ?? true,
      stack: saved.sectionVisibility?.stack ?? true,
      experience: saved.sectionVisibility?.experience ?? true,
      testimonials: saved.sectionVisibility?.testimonials ?? true,
      contact: saved.sectionVisibility?.contact ?? true,
    },
    heroSlides:
      saved.heroSlides && saved.heroSlides.length > 0
        ? saved.heroSlides
        : DEFAULT_APPEARANCE.heroSlides,
    pageBackdrops: {
      cta: saved.pageBackdrops?.cta || DEFAULT_APPEARANCE.pageBackdrops.cta,
      articles:
        saved.pageBackdrops?.articles ||
        DEFAULT_APPEARANCE.pageBackdrops.articles,
      tutorials:
        saved.pageBackdrops?.tutorials ||
        DEFAULT_APPEARANCE.pageBackdrops.tutorials,
      news: saved.pageBackdrops?.news || DEFAULT_APPEARANCE.pageBackdrops.news,
      resources:
        saved.pageBackdrops?.resources ||
        DEFAULT_APPEARANCE.pageBackdrops.resources,
      projects:
        saved.pageBackdrops?.projects ||
        DEFAULT_APPEARANCE.pageBackdrops.projects,
      research:
        saved.pageBackdrops?.research ||
        DEFAULT_APPEARANCE.pageBackdrops.research,
    },
    hubHeaders: {
      articles: mergeHubHeader(saved.hubHeaders?.articles, DEFAULT_HUB_HEADERS.articles),
      tutorials: mergeHubHeader(saved.hubHeaders?.tutorials, DEFAULT_HUB_HEADERS.tutorials),
      news: mergeHubHeader(saved.hubHeaders?.news, DEFAULT_HUB_HEADERS.news),
      resources: mergeHubHeader(saved.hubHeaders?.resources, DEFAULT_HUB_HEADERS.resources),
      projects: mergeHubHeader(saved.hubHeaders?.projects, DEFAULT_HUB_HEADERS.projects),
      research: mergeHubHeader(saved.hubHeaders?.research, DEFAULT_HUB_HEADERS.research),
    },
  };
}
