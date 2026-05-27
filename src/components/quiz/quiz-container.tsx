"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuizState } from "@/hooks/use-quiz-state";
import { ProgressBar } from "@/components/ui/progress-bar";
import { AnswerOption } from "./answer-option";
import { cn } from "@/lib/utils";

export function QuizContainer() {
  const router = useRouter();
  const {
    currentQuestion,
    currentStep,
    totalQuestions,
    isComplete,
    submitAnswer,
    goBack,
    canGoBack,
  } = useQuizState();

  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState<"in" | "out">("in");

  useEffect(() => {
    if (isComplete) {
      router.push("/results");
    }
  }, [isComplete, router]);

  useEffect(() => {
    setSelectedAnswers([]);
    setSlideDirection("in");
    setIsAnimating(true);
    const timeout = setTimeout(() => setIsAnimating(false), 400);
    return () => clearTimeout(timeout);
  }, [currentStep]);

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-surface-200 text-lg">読み込み中...</div>
      </div>
    );
  }

  const isMulti = currentQuestion.type === "multi";
  const maxSelections = currentQuestion.maxSelections ?? 1;

  const handleSelect = (answerId: string) => {
    if (isMulti) {
      setSelectedAnswers((prev) => {
        if (prev.includes(answerId)) {
          return prev.filter((id) => id !== answerId);
        }
        if (prev.length >= maxSelections) {
          return [...prev.slice(1), answerId];
        }
        return [...prev, answerId];
      });
    } else {
      setSlideDirection("out");
      setIsAnimating(true);
      setTimeout(() => {
        submitAnswer(currentQuestion.id, [answerId]);
      }, 300);
    }
  };

  const handleSubmitMulti = () => {
    if (selectedAnswers.length === 0) return;
    setSlideDirection("out");
    setIsAnimating(true);
    setTimeout(() => {
      submitAnswer(currentQuestion.id, selectedAnswers);
    }, 300);
  };

  const handleGoBack = () => {
    setSlideDirection("out");
    setIsAnimating(true);
    setTimeout(() => {
      goBack();
    }, 200);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="mb-8">
        <ProgressBar current={currentStep + 1} total={totalQuestions} />
      </div>

      <div
        className={cn(
          "transition-all duration-300",
          isAnimating && slideDirection === "in" && "animate-slide-in-right",
          isAnimating && slideDirection === "out" && "animate-slide-out-left"
        )}
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-surface-50 mb-2">
            {currentQuestion.text}
          </h2>
          {currentQuestion.subtitle && (
            <p className="text-surface-200/60">{currentQuestion.subtitle}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQuestion.answers.map((answer) => (
            <AnswerOption
              key={answer.id}
              text={answer.text}
              emoji={answer.emoji}
              description={answer.description}
              isSelected={selectedAnswers.includes(answer.id)}
              onClick={() => handleSelect(answer.id)}
            />
          ))}
        </div>

        {isMulti && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleSubmitMulti}
              disabled={selectedAnswers.length === 0}
              className={cn(
                "px-8 py-3 rounded-xl font-bold text-white transition-all duration-200",
                selectedAnswers.length > 0
                  ? "bg-gradient-to-r from-primary-600 to-sakura-600 hover:scale-105 active:scale-100 shadow-lg shadow-primary-600/20"
                  : "bg-surface-700 text-surface-200/40 cursor-not-allowed"
              )}
            >
              次へ →
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        {canGoBack && (
          <button
            type="button"
            onClick={handleGoBack}
            className="text-surface-200/50 hover:text-surface-200 transition-colors text-sm flex items-center gap-1"
          >
            ← 前の質問に戻る
          </button>
        )}
      </div>
    </div>
  );
}
