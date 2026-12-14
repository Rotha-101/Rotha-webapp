import type { ReactNode } from "react";

import { CodeBlock } from "@/components/primitives/code-block";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

function renderInline(text: string): ReactNode[] {
  const segments = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return segments.map((seg, i) => {
    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
      return (
        <strong key={i} className={tokens.overrides["article-strong"]}>
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
      return (
        <code key={i} className={tokens.overrides["article-inline-code"]}>
          {seg.slice(1, -1)}
        </code>
      );
    }
    return seg;
  });
}

type RichMarkdownProps = {
  content: string;
  variant?: "default" | "sketch";
  className?: string;
};

export function RichMarkdown({
  content,
  variant = "default",
  className,
}: RichMarkdownProps) {
  const isSketch = variant === "sketch";
  const chunks = content.split(/(```[a-zA-Z0-9_-]*\n[\s\S]*?\n```)/g);

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {chunks.map((chunk, chunkIdx) => {
        const codeMatch = chunk.match(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)\n```/);
        if (codeMatch) {
          const lang = codeMatch[1] || "python";
          const code = codeMatch[2];
          return (
            <CodeBlock
              key={chunkIdx}
              code={code}
              language={lang}
              variant={variant}
            />
          );
        }

        const blocks = chunk.split(/\n{2,}/);
        return blocks.map((rawBlock, bIdx) => {
          const trimmed = rawBlock.trim();
          if (!trimmed) return null;
          const key = `${chunkIdx}-${bIdx}`;

          if (trimmed.startsWith("# ")) {
            return (
              <Text key={key} as="h2" variant="display-sm" className="mt-4">
                {trimmed.slice(2).trim()}
              </Text>
            );
          }

          if (trimmed.startsWith("## ")) {
            return (
              <div
                key={key}
                className={cn(
                  "mt-4 pb-2",
                  isSketch
                    ? tokens.overrides["article-sketch-divider"]
                    : tokens.overrides["hairline-bottom"],
                )}
              >
                <Text as="h2" variant="title-lg">
                  {trimmed.slice(3).trim()}
                </Text>
              </div>
            );
          }

          if (trimmed.startsWith("### ")) {
            return (
              <Text key={key} as="h3" variant="title-md" className="mt-2">
                {trimmed.slice(4).trim()}
              </Text>
            );
          }

          if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
            const formula = trimmed.slice(2, -2).trim();
            return (
              <div
                key={key}
                className={cn(
                  tokens.overrides["output-box"],
                  "my-2 py-4 text-center overflow-x-auto",
                )}
              >
                {formula}
              </div>
            );
          }

          if (trimmed.startsWith("> ")) {
            const quoteText = trimmed
              .split("\n")
              .map((line) => line.replace(/^>\s?/, ""))
              .join(" ");
            return (
              <blockquote
                key={key}
                className={
                  isSketch
                    ? tokens.overrides["article-sketch-quote"]
                    : tokens.overrides["article-quote"]
                }
              >
                {renderInline(quoteText)}
              </blockquote>
            );
          }

          if (trimmed.includes("|") && trimmed.includes("\n")) {
            const tableRows = trimmed
              .split("\n")
              .filter((row) => !/^\s*\|?[\s:-]+\|/.test(row));
            if (tableRows.length > 0) {
              return (
                <div key={key} className="overflow-x-auto my-2">
                  <table className={tokens.overrides.table}>
                    <tbody>
                      {tableRows.map((row, rIdx) => {
                        const cells = row
                          .split("|")
                          .map((c) => c.trim())
                          .filter(Boolean);
                        return (
                          <tr
                            key={rIdx}
                            className={
                              rIdx === 0
                                ? tokens.overrides["table-head"]
                                : tokens.overrides["table-row"]
                            }
                          >
                            {cells.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={cn(
                                  tokens.overrides["table-cell"],
                                  rIdx === 0 && tokens.overrides["table-cell-strong"],
                                )}
                              >
                                {renderInline(cell)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            }
          }

          const lines = trimmed.split("\n");
          const isUnordered = lines.every((l) => /^\s*[-*]\s+/.test(l));
          if (isUnordered) {
            return (
              <ul key={key} role="list" className="flex flex-col gap-2.5 pl-1">
                {lines.map((line, lIdx) => (
                  <li key={lIdx} className="flex items-start gap-3">
                    <span className={tokens.overrides["bullet-dot"]} />
                    <span className={tokens.overrides["article-body"]}>
                      {renderInline(line.replace(/^\s*[-*]\s+/, ""))}
                    </span>
                  </li>
                ))}
              </ul>
            );
          }

          const isOrdered = lines.every((l) => /^\s*\d+\.\s+/.test(l));
          if (isOrdered) {
            return (
              <ol key={key} role="list" className="flex flex-col gap-2.5 pl-1">
                {lines.map((line, lIdx) => (
                  <li key={lIdx} className="flex items-start gap-3">
                    <span className={tokens.overrides["count-strong"]}>
                      {lIdx + 1}
                    </span>
                    <span className={tokens.overrides["article-body"]}>
                      {renderInline(line.replace(/^\s*\d+\.\s+/, ""))}
                    </span>
                  </li>
                ))}
              </ol>
            );
          }

          return (
            <p key={key} className={tokens.overrides["article-body"]}>
              {renderInline(trimmed)}
            </p>
          );
        });
      })}
    </div>
  );
}
