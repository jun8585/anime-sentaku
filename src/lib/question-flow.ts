import type { Question } from "./types";
import questionsData from "@/data/questions.json";

const allQuestions = questionsData as Question[];

export function getQuestionById(id: string): Question | undefined {
  return allQuestions.find((q) => q.id === id);
}

function meetsCondition(
  question: Question,
  answers: Record<string, string[]>
): boolean {
  if (!question.condition) return true;

  const { questionId, answerId, operator } = question.condition;
  const userAnswers = answers[questionId];
  if (!userAnswers) return false;

  const targetIds = Array.isArray(answerId) ? answerId : [answerId];
  const hasMatch = targetIds.some((id) => userAnswers.includes(id));

  return operator === "includes" ? hasMatch : !hasMatch;
}

export function buildQuestionSequence(
  answers: Record<string, string[]>
): string[] {
  return allQuestions
    .filter((q) => meetsCondition(q, answers))
    .sort((a, b) => a.priority - b.priority)
    .map((q) => q.id);
}

export function getNextQuestion(
  answeredIds: string[],
  answers: Record<string, string[]>
): Question | null {
  const sequence = buildQuestionSequence(answers);
  const nextId = sequence.find((id) => !answeredIds.includes(id));
  if (!nextId) return null;
  if (answeredIds.length >= 8) return null;
  return getQuestionById(nextId) ?? null;
}

export function getTotalQuestions(
  answers: Record<string, string[]>
): number {
  return Math.min(buildQuestionSequence(answers).length, 8);
}

export function getAllQuestions(): Question[] {
  return allQuestions;
}
