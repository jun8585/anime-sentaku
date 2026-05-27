"use client";

import Image from "next/image";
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
  const { anime, matchPercentage } = scored;

  return (
    <div
      className="animate-fade-in-up opacity-0 border border-surface-700 rounded-2xl bg-surface-900/80 backdrop-blur-sm overflow-hidden hover:border-primary-700/40 transition-colors"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <div className="flex">
        <div className="relative w-24 sm:w-32 flex-shrink-0">
          <Image
            src={anime.imageUrl}
            alt={anime.title.ja}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 96px, 128px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-900/80" />
        </div>

        <div className="flex-1 min-w-0 p-4 sm:p-5">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-primary-400 font-bold">
                  #{rank} おすすめ
                </span>
                <span className="text-xs font-bold text-primary-300 bg-primary-900/40 px-2 py-0.5 rounded-full">
                  {matchPercentage}%
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-surface-50 leading-tight">
                {anime.title.ja}
              </h3>
              <p className="text-sm text-surface-200/60 mt-0.5">
                {anime.title.en}
              </p>
            </div>

            <MatchMeter percentage={matchPercentage} />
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

          <div className="mt-3">
            <p className="text-sm text-surface-200/80 leading-relaxed line-clamp-2">
              {anime.synopsis}
            </p>
          </div>

          <div className="mt-3">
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
    </div>
  );
}
