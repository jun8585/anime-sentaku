"use client";

import { useMemo, useEffect, useState } from "react";
import type { ScoredAnime, ScoringState } from "@/lib/types";
import { computeRecommendations } from "@/lib/recommendation-engine";

export function useRecommendations(): {
  recommendations: ScoredAnime[];
  isLoading: boolean;
  hasData: boolean;
} {
  const [scoringState, setScoringState] = useState<ScoringState | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("anime-sentaku-results");
      if (stored) {
        setScoringState(JSON.parse(stored));
      }
    } catch {
      // sessionStorage unavailable
    }
    setIsLoading(false);
  }, []);

  const recommendations = useMemo(() => {
    if (!scoringState) return [];
    return computeRecommendations(scoringState);
  }, [scoringState]);

  return {
    recommendations,
    isLoading,
    hasData: scoringState !== null,
  };
}
