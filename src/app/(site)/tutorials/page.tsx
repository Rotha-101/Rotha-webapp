import { ArrowRightIcon, CodeIcon, GraphIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { listTutorials } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Interactive Programming Tutorials (W3Schools Style) | Chea Rotha",
  description:
    "Learn Python, Time-Series Modeling, Machine Learning, and Data Science with step-by-step interactive lessons, runnable code examples, expected outputs, and quizzes.",
};

export default async function TutorialsHubPage() {
  const tutorials = await listTutorials();

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <Container className="py-12 sm:py-16 flex flex-col gap-12">
        {/* Hub Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <div className="flex items-center gap-2">
            <span className={tokens.overrides["badge-code"]}>PRACTICAL TUTORIALS</span>
            <span className={tokens.overrides["card-meta"]}>W3Schools-Inspired Interactive Curriculum</span>
          </div>
          <Text as="h1" variant="display-sm">
            Learn Coding & Machine Learning Step by Step
          </Text>
          <Text variant="body-md" className={tokens.overrides["text-muted"]}>
            Self-paced technical tutorials designed for beginners and practicing data scientists. Each chapter includes explanations, code snippets, expected outputs, and knowledge-check quizzes.
          </Text>
        </div>

        {/* Tutorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tutorials.map((tut) => (
            <div
              key={tut.id}
              className={cn(
                tokens.overrides["admin-panel"],
                "flex flex-col justify-between gap-6 p-8 border-2 hover:border-neutral-900 dark:hover:border-white transition-all",
              )}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="size-12 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-bold">
                    <Icon icon={tut.icon === "LineChart" ? GraphIcon : CodeIcon} />
                  </div>
                  <span className={tokens.overrides["badge-code"]}>
                    {tut.category}
                  </span>
                </div>

                <h2 className={cn(tokens.typography["title-lg"], tokens.overrides["text-ink"])}>
                  {tut.title}
                </h2>

                <p className={cn(tokens.typography["body-md"], tokens.overrides["text-muted"])}>
                  {tut.description}
                </p>
              </div>

              <div className="flex flex-col gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="capitalize">Level: {tut.difficulty}</span>
                  <span className={tokens.overrides["badge-success"]}>Interactive</span>
                </div>

                <Button variant="primary" asChild className="w-full justify-center">
                  <NextLink href={`/tutorials/${tut.slug}`}>
                    Start tutorial
                    <Icon icon={ArrowRightIcon} />
                  </NextLink>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
