import {
  ArrowUpRightIcon,
  BookIcon,
  DatabaseIcon,
  FileCodeIcon,
  StackIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";

import { EditorialMediaFrame } from "@/components/data-display/editorial-media-frame";
import { EmptyStatePanel } from "@/components/data-display/empty-state-panel";
import { HubFilterBar } from "@/components/data-display/hub-filter-bar";
import {
  JapanScenicShowcase,
  type JapanShowcaseSlide,
} from "@/components/islands/japan-scenic-showcase";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { HubHeader } from "@/components/sections/hub-header";
import { JAPAN_TAB_BACKDROPS, resolveMediaAsset } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import { listLearningResources } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Curated Learning Resources & Data Toolkits | Chea Rotha",
  description:
    "Hand-picked data science cheatsheets, mathematical statistics textbooks, open energy datasets, and high-performance tools curated by Chea Rotha.",
};

interface PageProps {
  searchParams?: Promise<{ category?: string; search?: string }>;
}

const getIcon = (cat: string) => {
  switch (cat) {
    case "cheatsheet":
      return FileCodeIcon;
    case "dataset":
      return DatabaseIcon;
    case "book":
      return BookIcon;
    default:
      return StackIcon;
  }
};

export default async function LearningResourcesPage({ searchParams }: PageProps) {
  const resolved = searchParams ? await searchParams : {};
  const activeType = resolved.category || "";
  const search = resolved.search ? resolved.search.trim().toLowerCase() : "";

  const allResources = await listLearningResources();
  let resources = allResources;
  if (activeType) {
    resources = resources.filter((r) => r.category === activeType);
  }
  if (search) {
    resources = resources.filter(
      (r) =>
        r.title.toLowerCase().includes(search) ||
        r.description.toLowerCase().includes(search) ||
        r.category.toLowerCase().includes(search),
    );
  }

  const backdrop = JAPAN_TAB_BACKDROPS.resources;
  const RESOURCE_SHORT_LABELS: Record<string, string> = {
    "Pandas & NumPy Time-Series Cheatsheet": "Pandas Guide",
    "Open Power System Data — Grid & Renewable Generation": "Power Datasets",
    "Forecasting: Principles and Practice (Hyndman & Athanasopoulos)": "FPP3 Book",
    "Scikit-Learn Model Evaluation & Pipeline Guide": "Sklearn Pipelines",
  };

  const showcaseSlides: JapanShowcaseSlide[] = allResources
    .slice(0, 4)
    .map((item, idx) => ({
      id: item.id,
      shortLabel:
        RESOURCE_SHORT_LABELS[item.title] ||
        item.title.split(" ").slice(0, 2).join(" ") ||
        `Resource ${idx + 1}`,
      title: item.title,
      summary: item.description,
      sectionHeading: `${item.category.toUpperCase()} · ${item.isFree ? "Free Open Access" : "Premium Reference"}`,
      sectionBody:
        "Vetted directly for applied econometric forecasting, Python data pipelines, and energy grid research workflows.",
      footerLead: `Curated Toolkit #${idx + 1} — `,
      footerHighlight: "Browse full library ↓",
      ctaHref: "#directory",
      backdropSrc: backdrop.src,
      backdropAlt: backdrop.alt,
    }));

  const CATEGORIES = [
    { label: "All Resources", slug: "", count: allResources.length },
    {
      label: "Cheatsheets",
      slug: "cheatsheet",
      count: allResources.filter((r) => r.category === "cheatsheet").length,
    },
    {
      label: "Datasets",
      slug: "dataset",
      count: allResources.filter((r) => r.category === "dataset").length,
    },
    {
      label: "Books",
      slug: "book",
      count: allResources.filter((r) => r.category === "book").length,
    },
    {
      label: "Tools",
      slug: "tool",
      count: allResources.filter((r) => r.category === "tool").length,
    },
  ];

  return (
    <div className={tokens.overrides["band-canvas"]}>
      {showcaseSlides.length > 0 ? (
        <JapanScenicShowcase
          brandMark="resources."
          ariaLabel="Curated learning resources showcase"
          topLinks={[
            { label: "Toolkit Index", href: "#directory" },
            { label: "Tutorials", href: "/tutorials" },
            { label: "Courses", href: "/courses" },
          ]}
          slides={showcaseSlides}
        />
      ) : null}

      <section id="directory" className="scroll-mt-16">
        <Container className="py-12 sm:py-16 flex flex-col gap-10">
          <HubHeader
            variant="sketch"
            eyebrow="Resources"
            eyebrowNote="Verified Toolkits, Open Datasets & Literature"
            title="Developer & Data Scientist Resources"
            description="A vetted index of high-utility cheatsheets, global energy and macro datasets, quantitative textbooks, and modeling toolkits."
            stats={[
              { label: "Verified resources", value: allResources.length },
              { label: "Open access", value: allResources.filter((r) => r.isFree).length },
            ]}
          />

          <HubFilterBar
            baseHref="/resources#directory"
            activeCategory={activeType}
            categories={CATEGORIES}
            searchQuery={resolved.search ?? ""}
            searchPlaceholder="Search resources..."
          />

          {resources.length === 0 ? (
            <EmptyStatePanel
              title="No resources match your filter"
              description="Reset the category filter or search for Pandas, Statsmodels, or Power Data."
              resetHref="/resources#directory"
              resetLabel="View all resources"
            />
          ) : (
            <div className={tokens.layout["feature-grid-3"]}>
              {resources.map((item) => {
                const media = resolveMediaAsset(null, "resources", [
                  item.category,
                ]);
                return (
                  <article
                    key={item.id}
                    className={cn(
                      tokens.overrides["project-card-shell"],
                      "flex h-full flex-col",
                    )}
                  >
                    <EditorialMediaFrame
                      src={media.src}
                      alt={media.alt}
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      unoptimized={media.isPlaceholder}
                    />

                    <div className={tokens.overrides["project-card-body"]}>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={tokens.overrides["service-icon-box"]}>
                              <Icon icon={getIcon(item.category)} />
                            </span>
                            <Badge>{item.category}</Badge>
                          </div>
                          <span className={tokens.overrides["badge-success"]}>
                            {item.isFree ? "Free Access" : "Premium"}
                          </span>
                        </div>

                        <Text as="h2" variant="title-md">
                          {item.title}
                        </Text>

                        <Text variant="body-sm" tone="muted" className="text-pretty">
                          {item.description}
                        </Text>
                      </div>

                      <div
                        className={cn(
                          "mt-auto pt-4",
                          tokens.overrides["hairline-top"],
                        )}
                      >
                        <Button
                          variant="secondary"
                          asChild
                          className="w-full justify-between"
                        >
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>Access resource</span>
                            <Icon icon={ArrowUpRightIcon} />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
