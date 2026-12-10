import {
  ArrowUpRightIcon,
  BookIcon,
  DatabaseIcon,
  FileCodeIcon,
  StackIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";

import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { listLearningResources } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Curated Learning Resources & Data Toolkits | Chea Rotha",
  description:
    "Hand-picked data science cheatsheets, mathematical statistics textbooks, open energy datasets, and high-performance tools curated by Chea Rotha.",
};

export default async function LearningResourcesPage() {
  const resources = await listLearningResources();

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

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>CURATED REPOSITORY</span>
            <span className={tokens.overrides["card-meta"]}>Verified Toolkits & Literature</span>
          </div>
          <Text as="h1" variant="display-sm">
            Developer & Data Scientist Resources
          </Text>
          <Text variant="body-md" className={tokens.overrides["text-muted"]}>
            A curated index of high-utility cheat sheets, open datasets, textbooks, and documentation for machine learning engineering and quantitative modeling.
          </Text>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((item) => (
            <div
              key={item.id}
              className={cn(
                tokens.overrides["admin-panel"],
                "flex flex-col justify-between gap-6 p-6 border hover:border-neutral-900 dark:hover:border-white transition-all",
              )}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="size-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200">
                    <Icon icon={getIcon(item.category)} />
                  </div>
                  <span className={tokens.overrides["badge-code"]}>
                    {item.isFree ? "Free Access" : "Premium"}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs uppercase font-semibold tracking-wider text-neutral-500">
                    {item.category}
                  </span>
                  <h2 className={cn(tokens.typography["title-md"], tokens.overrides["text-ink"])}>
                    {item.title}
                  </h2>
                  <p className={cn(tokens.typography["body-sm"], tokens.overrides["text-muted"])}>
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <Button variant="secondary" asChild className="w-full justify-between">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    Access resource
                    <Icon icon={ArrowUpRightIcon} />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
