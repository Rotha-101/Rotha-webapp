import type { Href, RichParagraph } from "@/content/types";

// Rich paragraphs (the about copy) are edited as plain text with markdown-style
// links — "find me on [GitHub](https://github.com/x)." — and stored as the
// RichParagraph segment array the About section already renders. Pure, so the
// seed script and the unit tests can import it.

const LINK_RE = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

export interface RichTextLink {
  readonly text: string;
  readonly href: string;
}

/** Every [text](href) pair in the source, for validation before parsing. */
export function richTextLinks(source: string): RichTextLink[] {
  return [...source.matchAll(LINK_RE)].map((m) => ({ text: m[1], href: m[2] }));
}

/** Text → segments. Hrefs must already have passed hrefSchema. */
export function parseRichText(source: string): RichParagraph {
  const segments: (string | { text: string; href: Href })[] = [];
  let cursor = 0;
  for (const m of source.matchAll(LINK_RE)) {
    const index = m.index ?? 0;
    if (index > cursor) segments.push(source.slice(cursor, index));
    segments.push({ text: m[1], href: m[2] as Href });
    cursor = index + m[0].length;
  }
  if (cursor < source.length) segments.push(source.slice(cursor));
  return segments;
}

/** Segments → text. parseRichText(formatRichText(p)) round-trips. */
export function formatRichText(paragraph: RichParagraph): string {
  return paragraph
    .map((segment) =>
      typeof segment === "string"
        ? segment
        : `[${segment.text}](${segment.href})`,
    )
    .join("");
}
