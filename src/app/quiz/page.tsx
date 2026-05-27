"use client";

import { QuizContainer } from "@/components/quiz/quiz-container";

export default function QuizPage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center py-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-primary-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-sakura-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full">
        <QuizContainer />
      </div>
    </main>
  );
}
