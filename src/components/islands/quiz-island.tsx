"use client";

import { CheckCircleIcon, QuestionIcon, XCircleIcon } from "@primer/octicons-react";
import { useState } from "react";

import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export function QuizIsland({ questions }: { questions: QuizQuestion[] }) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});

  if (!questions || !questions.length) return null;

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (submitted[qIdx]) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleCheck = (qIdx: number) => {
    if (selectedAnswers[qIdx] === undefined) return;
    setSubmitted((prev) => ({ ...prev, [qIdx]: true }));
  };

  const handleReset = (qIdx: number) => {
    setSelectedAnswers((prev) => {
      const copy = { ...prev };
      delete copy[qIdx];
      return copy;
    });
    setSubmitted((prev) => {
      const copy = { ...prev };
      delete copy[qIdx];
      return copy;
    });
  };

  return (
    <div className="my-8 flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <Icon icon={QuestionIcon} />
        <h3 className={cn(tokens.typography["title-md"], tokens.overrides["text-ink"])}>
          Knowledge Check & Self-Assessment
        </h3>
      </div>

      <div className="flex flex-col gap-6">
        {questions.map((q, qIdx) => {
          const isAnswered = submitted[qIdx];
          const selected = selectedAnswers[qIdx];
          const isCorrect = isAnswered && selected === q.answerIndex;

          return (
            <div key={q.question} className={tokens.overrides["interactive-pane"]}>
              <p className={cn(tokens.typography["body-md"], tokens.overrides["count-strong"])}>
                {qIdx + 1}. {q.question}
              </p>

              <div className="flex flex-col gap-2">
                {q.options.map((opt, optIdx) => {
                  let optStyle: string = tokens.overrides["button-secondary-hover"];
                  if (isAnswered) {
                    if (optIdx === q.answerIndex) {
                      optStyle = tokens.overrides["badge-success"];
                    } else if (optIdx === selected) {
                      optStyle = tokens.overrides["badge-warning"];
                    }
                  } else if (selected === optIdx) {
                    optStyle = tokens.overrides["thumb-selected"];
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(qIdx, optIdx)}
                      className={cn(
                        "flex items-center justify-between rounded-md border border-line p-3.5 text-left text-sm transition-colors",
                        optStyle,
                      )}
                    >
                      <span>{opt}</span>
                      {isAnswered && optIdx === q.answerIndex ? (
                        <span className="text-success">
                          <Icon icon={CheckCircleIcon} />
                        </span>
                      ) : isAnswered && optIdx === selected && !isCorrect ? (
                        <span className="text-danger">
                          <Icon icon={XCircleIcon} />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between gap-4">
                {!isAnswered ? (
                  <Button
                    variant="primary"
                    disabled={selected === undefined}
                    onClick={() => handleCheck(qIdx)}
                  >
                    Check Answer
                  </Button>
                ) : (
                  <Button variant="secondary" onClick={() => handleReset(qIdx)}>
                    Try Again
                  </Button>
                )}
              </div>

              {isAnswered ? (
                <div
                  className={cn(
                    "mt-3 rounded-md p-4 text-caption sm:text-sm leading-relaxed border",
                    isCorrect
                      ? "bg-success-subtle text-fg border-success-muted"
                      : "bg-attention-subtle text-fg border-attention-muted",
                  )}
                >
                  <p className="font-semibold">{isCorrect ? "Correct!" : "Not quite."}</p>
                  <p className="mt-1">{q.explanation}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
