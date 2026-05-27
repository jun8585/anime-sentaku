"use client";

import { useCallback, useState } from "react";
import type { QuizState, ScoringState } from "@/lib/types";
import { getNextQuestion, getTotalQuestions, getQuestionById } from "@/lib/question-flow";
import { applyAnswerScores, createInitialScoringState } from "@/lib/recommendation-engine";

const INITIAL_STATE: QuizState = {
  currentStep: 0,
  answers: {},
  scoringState: createInitialScoringState(),
  questionSequence: [],
  isComplete: false,
};

export function useQuizState() {
  const [state, setState] = useState<QuizState>(INITIAL_STATE);
  const [answeredQuestionIds, setAnsweredQuestionIds] = useState<string[]>([]);

  const currentQuestion = getNextQuestion(answeredQuestionIds, state.answers);
  const totalQuestions = getTotalQuestions(state.answers);

  const submitAnswer = useCallback(
    (questionId: string, selectedAnswerIds: string[]) => {
      setState((prev) => {
        const question = getQuestionById(questionId);
        if (!question) return prev;

        const newAnswers = { ...prev.answers, [questionId]: selectedAnswerIds };

        let newScoringState: ScoringState = prev.scoringState;
        for (const answerId of selectedAnswerIds) {
          const answer = question.answers.find((a) => a.id === answerId);
          if (answer) {
            newScoringState = applyAnswerScores(
              newScoringState,
              answer.scoreModifiers
            );
          }
        }

        const newAnsweredIds = [...answeredQuestionIds, questionId];
        const nextQ = getNextQuestion(newAnsweredIds, newAnswers);
        const isComplete = nextQ === null;

        if (isComplete) {
          try {
            sessionStorage.setItem(
              "anime-sentaku-results",
              JSON.stringify(newScoringState)
            );
          } catch {
            // sessionStorage unavailable
          }
        }

        return {
          ...prev,
          currentStep: prev.currentStep + 1,
          answers: newAnswers,
          scoringState: newScoringState,
          isComplete,
        };
      });

      setAnsweredQuestionIds((prev) => [...prev, questionId]);
    },
    [answeredQuestionIds]
  );

  const goBack = useCallback(() => {
    if (answeredQuestionIds.length === 0) return;

    const lastQuestionId = answeredQuestionIds[answeredQuestionIds.length - 1];
    const newAnsweredIds = answeredQuestionIds.slice(0, -1);

    setState((prev) => {
      const newAnswers = { ...prev.answers };
      const removedAnswerIds = newAnswers[lastQuestionId] ?? [];
      delete newAnswers[lastQuestionId];

      let newScoringState = createInitialScoringState();
      for (const [qId, ansIds] of Object.entries(newAnswers)) {
        const q = getQuestionById(qId);
        if (!q) continue;
        for (const ansId of ansIds) {
          const ans = q.answers.find((a) => a.id === ansId);
          if (ans) {
            newScoringState = applyAnswerScores(
              newScoringState,
              ans.scoreModifiers
            );
          }
        }
      }

      return {
        ...prev,
        currentStep: prev.currentStep - 1,
        answers: newAnswers,
        scoringState: newScoringState,
        isComplete: false,
      };
    });

    setAnsweredQuestionIds(newAnsweredIds);
  }, [answeredQuestionIds]);

  const reset = useCallback(() => {
    setState(INITIAL_STATE);
    setAnsweredQuestionIds([]);
    try {
      sessionStorage.removeItem("anime-sentaku-results");
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  return {
    currentQuestion,
    currentStep: state.currentStep,
    totalQuestions,
    answers: state.answers,
    scoringState: state.scoringState,
    isComplete: state.isComplete,
    submitAnswer,
    goBack,
    reset,
    canGoBack: answeredQuestionIds.length > 0,
  };
}
