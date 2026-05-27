"use client";

import { cn } from "@/lib/utils";

interface AnswerOptionProps {
  text: string;
  emoji?: string;
  description?: string;
  isSelected: boolean;
  onClick: () => void;
}

export function AnswerOption({
  text,
  emoji,
  description,
  isSelected,
  onClick,
}: AnswerOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
        "hover:scale-[1.02] active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400",
        isSelected
          ? "border-primary-400 bg-primary-900/30 shadow-lg shadow-primary-600/10"
          : "border-surface-700 bg-surface-900/50 hover:border-surface-200/30 hover:bg-surface-800/50"
      )}
    >
      <div className="flex items-center gap-3">
        {emoji && <span className="text-2xl flex-shrink-0">{emoji}</span>}
        <div className="flex-1 min-w-0">
          <div
            className={cn(
              "font-medium",
              isSelected ? "text-primary-200" : "text-surface-50"
            )}
          >
            {text}
          </div>
          {description && (
            <div className="text-sm text-surface-200/60 mt-0.5">
              {description}
            </div>
          )}
        </div>
        {isSelected && (
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
    </button>
  );
}
