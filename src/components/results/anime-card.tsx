"use client";

import { useState } from "react";
import type { ScoredAnime } from "@/lib/types";
import { MatchMeter } from "./match-meter";
import { Badge } from "@/components/ui/badge";
import { GENRE_LABELS } from "@/constants/tags";
import type { Genre } from "@/lib/types";

interface AnimeCardProps {
  scored: ScoredAnime;
  rank: number;
  delay: number;
}

export function AnimeCard({ scored, rank, delay }: AnimeCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { anime, matchPercentage } = scored;

  return (
    <div
      className="animate-fade-in-up opacity-0 border border-surface-700 rounded-2xl bg-surface-900/80 backdrop-blur-sm overflow-hidden hover:border-primary-700/40 transition-colors"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <div className="p-5 sm:p-6">
        <div className="flex gap-4 sm:gap-6">
          <MatchMeter percentage={matchPercentage} />

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <div className="text-xs text-primary-400 font-bold mb-1">
                  #{rank} おすすめ
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-surface-50 leading-tight">
                  {anime.title.ja}
                </h3>
                <p className="text-sm text-surface-200/60 mt-0.5">
                  {anime.title.en}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {anime.genres.slice(0, 4).map((genre) => (
                <Badge key={genre} variant="primary">
                  {GENRE_LABELS[genre as Genre] ?? genre}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-surface-200/70">
              <span>⭐ {anime.malScore}</span>
              <span>📺 {anime.totalEpisodes === 1 ? "映画" : `${anime.totalEpisodes}話`}</span>
              <span>📅 {anime.year}年</span>
              <span>🏢 {anime.studios[0]}</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm text-surface-200/80 leading-relaxed">
            {anime.synopsis}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={anime.malUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-surface-800 text-surface-200 hover:bg-surface-700 transition-colors"
          >
            MyAnimeList →
          </a>
        </div>
      </div>
    </div>
  );
}
