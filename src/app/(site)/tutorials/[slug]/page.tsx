import { BookIcon, ClockIcon, WorkflowIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RichMarkdown } from "@/components/data-display/rich-markdown";
import { TokyoDetailHero } from "@/components/data-display/tokyo-detail-hero";
import { BookContentEnhancer } from "@/components/islands/book-content-enhancer";
import { QuizIsland, type QuizQuestion } from "@/components/islands/quiz-island";
import {
  TutorialChapterActions,
  TutorialChapterSidebar,
  TutorialChapterStatusBadge,
  type ProgressChapterItem,
} from "@/components/islands/tutorial-chapter-progress";
import { CodeBlock } from "@/components/primitives/code-block";
import { Container } from "@/components/primitives/container";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import { JAPAN_TAB_BACKDROPS } from "@/content/placeholders";
import * as tokens from "@/design/tokens";
import {
  getTutorialLessonContent,
  getTutorialWithCurriculum,
} from "@/lib/cms/admin-queries";
import { resolveAppearance } from "@/lib/cms/appearance";
import { getSiteData } from "@/lib/cms/public";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lesson?: string; chapter?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getTutorialWithCurriculum(slug, { publishedOnly: true });
  if (!data) return { title: "Tutorial Not Found" };

  return {
    title: `${data.tutorial.title} — Interactive Tutorial | Chea Rotha`,
    description: data.tutorial.description,
  };
}

export default async function TutorialReaderPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const resolvedParams = searchParams ? await searchParams : {};
  const requestedSlug = resolvedParams.chapter || resolvedParams.lesson || "";

  const [data, siteData] = await Promise.all([
    getTutorialWithCurriculum(slug, { publishedOnly: true }),
    getSiteData(),
  ]);
  if (!data) notFound();

  const { tutorial, chapters } = data;
  const appearance = resolveAppearance(siteData.appearance);
  const backdrop = {
    src: appearance.pageBackdrops.tutorials,
    alt: JAPAN_TAB_BACKDROPS.tutorials.alt,
  };

  // Flatten chapters + lessons into an ordered reading sequence (100% from PostgreSQL)
  const orderedEntries = chapters.flatMap((ch, chIdx) =>
    ch.lessons.map((lesson) => ({
      chapter: ch,
      chapterIndex: chIdx,
      lesson,
      code: ch.code || String(chIdx + 1).padStart(2, "0"),
    })),
  );

  const isHtmlBook = orderedEntries.some((e) => e.lesson.contentFormat === "html");
  const activeIndex =
    orderedEntries.length > 0
      ? Math.max(
          0,
          orderedEntries.findIndex((e) => e.lesson.slug === requestedSlug),
        )
      : 0;
  const activeEntry = orderedEntries[activeIndex] ?? null;
  const activeBody = activeEntry
    ? await getTutorialLessonContent(activeEntry.lesson.id)
    : null;

  const prevEntry = activeIndex > 0 ? orderedEntries[activeIndex - 1] : null;
  const nextEntry =
    activeIndex < orderedEntries.length - 1
      ? orderedEntries[activeIndex + 1]
      : null;

  const queryKey = isHtmlBook ? "chapter" : "lesson";
  const sidebarItems: ProgressChapterItem[] = orderedEntries.map((entry, idx) => ({
    slug: entry.lesson.slug,
    code: isHtmlBook ? entry.code : String(idx + 1).padStart(2, "0"),
    title: entry.lesson.title,
    subtitle: isHtmlBook ? entry.lesson.titleKm ?? undefined : entry.chapter.title,
    meta: isHtmlBook ? `${entry.lesson.readingMinutes}m` : undefined,
    href: `/tutorials/${tutorial.slug}?${queryKey}=${entry.lesson.slug}`,
  }));

  const totalMinutes = orderedEntries.reduce(
    (sum, item) => sum + (item.lesson.readingMinutes || 10),
    0,
  );
  const coreChapterCount = orderedEntries.filter(
    (e) => e.code !== "00" && e.code !== "11",
  ).length;

  const activeChapterLabel = activeEntry
    ? isHtmlBook
      ? activeEntry.code === "00"
        ? "INTRODUCTION"
        : activeEntry.code === "11"
          ? "REFERENCES"
          : `CHAPTER ${activeEntry.code} OF ${String(coreChapterCount || orderedEntries.length).padStart(2, "0")}`
      : `LESSON ${String(activeIndex + 1).padStart(2, "0")} OF ${String(orderedEntries.length).padStart(2, "0")}`
    : "";

  return (
    <div className={tokens.overrides["band-canvas"]}>
      <TokyoDetailHero
        backHref="/tutorials"
        back="tutorials"
        eyebrow={`${tutorial.category} · ${tutorial.difficulty.toUpperCase()}`}
        title={tutorial.title}
        summary={tutorial.description}
        metaLine={
          isHtmlBook
            ? `${orderedEntries.length} Chapters · ~${totalMinutes} min · Bilingual Khmer & English`
            : `${chapters.length} Chapters · ${orderedEntries.length} Interactive Lessons`
        }
        backdropSrc={backdrop.src}
        backdropAlt={backdrop.alt}
      />

      <Container className="py-10 sm:py-14">
        <div className="tokyo-reader-grid">
          <TutorialChapterSidebar
            tutorialSlug={tutorial.slug}
            tutorialTitle={tutorial.title}
            activeSlug={activeEntry?.lesson.slug ?? ""}
            items={sidebarItems}
          />

          <article className="tokyo-reader-main">
            {activeEntry && activeBody ? (
              <>
                <header className="tokyo-reader-chapter-head">
                  <div className="tokyo-reader-chapter-meta-row">
                    <div className="tokyo-reader-chapter-badges">
                      <span className="tokyo-reader-pill-accent">
                        {activeChapterLabel}
                      </span>
                      <span className="tokyo-reader-pill-meta">
                        <Icon icon={ClockIcon} size="sm" />
                        {activeEntry.lesson.readingMinutes} min read
                      </span>
                      {activeEntry.lesson.svgCount > 0 ? (
                        <span className="tokyo-reader-pill-meta">
                          <Icon icon={BookIcon} size="sm" />
                          {activeEntry.lesson.svgCount} diagrams
                        </span>
                      ) : null}
                      {activeEntry.lesson.mermaidCount > 0 ? (
                        <span className="tokyo-reader-pill-meta">
                          <Icon icon={WorkflowIcon} size="sm" />
                          {activeEntry.lesson.mermaidCount} flow
                          {activeEntry.lesson.mermaidCount > 1 ? "s" : ""}
                        </span>
                      ) : null}
                    </div>
                    <TutorialChapterStatusBadge
                      tutorialSlug={tutorial.slug}
                      chapterSlug={activeEntry.lesson.slug}
                    />
                  </div>

                  {activeEntry.chapter.kicker ? (
                    <p className="tokyo-reader-kicker">
                      {activeEntry.chapter.kicker}
                    </p>
                  ) : null}

                  <h2 className="tokyo-reader-chapter-title">
                    {activeEntry.lesson.title}
                  </h2>

                  {activeEntry.lesson.outline &&
                  activeEntry.lesson.outline.length > 0 ? (
                    <nav
                      aria-label="In this chapter"
                      className="tokyo-reader-outline"
                    >
                      <span className="tokyo-reader-outline-label">
                        On this page
                      </span>
                      <div className="tokyo-reader-outline-links">
                        {activeEntry.lesson.outline.map((sec) => (
                          <a
                            key={sec.id}
                            href={`#${sec.id}`}
                            className="tokyo-reader-outline-link"
                          >
                            {sec.title}
                          </a>
                        ))}
                      </div>
                    </nav>
                  ) : null}
                </header>

                <div className="tokyo-reader-surface flex flex-col gap-6">
                  {activeBody.contentFormat === "html" ? (
                    <BookContentEnhancer
                      tutorialSlug={tutorial.slug}
                      chapterSlug={activeEntry.lesson.slug}
                      html={activeBody.content}
                    />
                  ) : (
                    <RichMarkdown content={activeBody.content} variant="sketch" />
                  )}

                  {activeBody.codeSnippet ? (
                    <div className="flex flex-col gap-2">
                      <Text as="span" variant="title-sm">
                        Example Code ({activeBody.language})
                      </Text>
                      <CodeBlock
                        code={activeBody.codeSnippet}
                        language={activeBody.language}
                        title={`${activeEntry.lesson.title} Example`}
                        expectedOutput={activeBody.expectedOutput}
                        variant="sketch"
                      />
                    </div>
                  ) : null}

                  {activeBody.quiz &&
                  Array.isArray(activeBody.quiz) &&
                  activeBody.quiz.length ? (
                    <QuizIsland questions={activeBody.quiz as QuizQuestion[]} />
                  ) : null}
                </div>

                <TutorialChapterActions
                  tutorialSlug={tutorial.slug}
                  currentSlug={activeEntry.lesson.slug}
                  totalCount={orderedEntries.length}
                  prev={
                    prevEntry
                      ? {
                          href: `/tutorials/${tutorial.slug}?${queryKey}=${prevEntry.lesson.slug}`,
                          label: isHtmlBook
                            ? `${prevEntry.code} ${prevEntry.lesson.title}`
                            : prevEntry.lesson.title,
                        }
                      : null
                  }
                  next={
                    nextEntry
                      ? {
                          href: `/tutorials/${tutorial.slug}?${queryKey}=${nextEntry.lesson.slug}`,
                          label: isHtmlBook
                            ? `${nextEntry.code} ${nextEntry.lesson.title}`
                            : nextEntry.lesson.title,
                          shortCode: nextEntry.code,
                        }
                      : null
                  }
                />
              </>
            ) : (
              <p className={tokens.overrides["card-meta"]}>
                No published chapters found in this tutorial yet.
              </p>
            )}
          </article>
        </div>
      </Container>
    </div>
  );
}
