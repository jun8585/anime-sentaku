import type { Era, EpisodeCategory } from "./types";

export function deriveEra(year: number): Era {
  if (year < 2010) return "classic";
  if (year < 2020) return "2010s";
  return "recent";
}

export function deriveEpisodeCategory(episodes: number): EpisodeCategory {
  if (episodes === 1) return "movie";
  if (episodes <= 13) return "short";
  if (episodes <= 26) return "medium";
  return "long";
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
