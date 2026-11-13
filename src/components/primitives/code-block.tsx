import { CopyButton } from "@/components/islands/copy-button";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export function CodeBlock({
  code,
  language = "python",
  title,
  expectedOutput,
}: {
  code: string;
  language?: string;
  title?: string;
  expectedOutput?: string | null;
}) {
  return (
    <div className="my-4 flex flex-col gap-3">
      <div className={tokens.overrides["code-box"]}>
        <div className={tokens.overrides["code-header"]}>
          <span>{title || language}</span>
          <CopyButton value={code} label="Copy" copiedLabel="Copied!" />
        </div>
        <pre className={tokens.overrides["code-pre"]}>
          <code>{code}</code>
        </pre>
      </div>

      {expectedOutput ? (
        <div className="flex flex-col gap-1.5">
          <span className={cn(tokens.overrides["card-meta"], tokens.overrides["count-strong"])}>
            Expected Output:
          </span>
          <div className={tokens.overrides["output-box"]}>
            <pre className="whitespace-pre-wrap">{expectedOutput}</pre>
          </div>
        </div>
      ) : null}
    </div>
  );
}

