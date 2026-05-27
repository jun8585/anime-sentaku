import type { AnimeEntry, ScoringState, ScoredAnime, ScoreModifier } from "./types";
import animeDatabase from "@/data/anime-database.json";

const WEIGHT_MULTIPLIERS: Record<string, number> = {
  genre: 3,
  mood: 2,
  theme: 2,
  complexity: 1.5,
  audience: 1,
};

export function createInitialScoringState(): ScoringState {
  return {
    attributeScores: {},
    hardFilters: {
      episodeCategory: "any",
      era: "any",
    },
  };
}

export function applyAnswerScores(
  state: ScoringState,
  modifiers: ScoreModifier[]
): ScoringState {
  const newScores = { ...state.attributeScores };
  const newFilters = { ...state.hardFilters };

  for (const mod of modifiers) {
    const key = `${mod.attributeType}:${mod.attribute}`;

    if (mod.attributeType === "episodes" && mod.weight > 0) {
      newFilters.episodeCategory = mod.attribute as ScoringState["hardFilters"]["episodeCategory"];
    } else if (mod.attributeType === "era" && mod.weight > 0) {
      newFilters.era = mod.attribute as ScoringState["hardFilters"]["era"];
    } else {
      newScores[key] = (newScores[key] ?? 0) + mod.weight;
    }
  }

  return {
    attributeScores: newScores,
    hardFilters: newFilters,
  };
}

function scoreAnime(anime: AnimeEntry, state: ScoringState): number {
  let score = 0;

  for (const genre of anime.genres) {
    const key = `genre:${genre}`;
    if (state.attributeScores[key]) {
      score += state.attributeScores[key] * WEIGHT_MULTIPLIERS.genre;
    }
  }

  for (const mood of anime.mood) {
    const key = `mood:${mood}`;
    if (state.attributeScores[key]) {
      score += state.attributeScores[key] * WEIGHT_MULTIPLIERS.mood;
    }
  }

  for (const theme of anime.themes) {
    const key = `theme:${theme}`;
    if (state.attributeScores[key]) {
      score += state.attributeScores[key] * WEIGHT_MULTIPLIERS.theme;
    }
  }

  const complexityKey = `complexity:${anime.storyComplexity}`;
  if (state.attributeScores[complexityKey]) {
    score += state.attributeScores[complexityKey] * WEIGHT_MULTIPLIERS.complexity;
  }

  for (const audience of anime.targetAudience) {
    const key = `audience:${audience}`;
    if (state.attributeScores[key]) {
      score += state.attributeScores[key] * WEIGHT_MULTIPLIERS.audience;
    }
  }

  if (
    state.hardFilters.episodeCategory &&
    state.hardFilters.episodeCategory !== "any" &&
    anime.episodeCategory !== state.hardFilters.episodeCategory
  ) {
    score *= 0.3;
  }

  if (
    state.hardFilters.era &&
    state.hardFilters.era !== "any" &&
    anime.era !== state.hardFilters.era
  ) {
    score *= 0.5;
  }

  return score;
}

function diversifyResults(
  results: ScoredAnime[],
  maxPerGenre: number
): ScoredAnime[] {
  const genreCounts: Record<string, number> = {};
  const diversified: ScoredAnime[] = [];

  for (const result of results) {
    const primaryGenre = result.anime.genres[0];
    const count = genreCounts[primaryGenre] ?? 0;

    if (count < maxPerGenre) {
      diversified.push(result);
      genreCounts[primaryGenre] = count + 1;
    }

    if (diversified.length >= 5) break;
  }

  if (diversified.length < 5) {
    for (const result of results) {
      if (!diversified.includes(result)) {
        diversified.push(result);
        if (diversified.length >= 5) break;
      }
    }
  }

  return diversified;
}

export function computeRecommendations(state: ScoringState): ScoredAnime[] {
  const animeList = animeDatabase as AnimeEntry[];

  const hasAnyScore = Object.values(state.attributeScores).some((v) => v !== 0);

  if (!hasAnyScore) {
    return animeList
      .sort((a, b) => b.malScore * b.popularity - a.malScore * a.popularity)
      .slice(0, 5)
      .map((anime) => ({
        anime,
        rawScore: 0,
        matchPercentage: Math.round(70 + Math.random() * 20),
        finalScore: anime.malScore * 10,
      }));
  }

  const scored = animeList.map((anime) => ({
    anime,
    rawScore: scoreAnime(anime, state),
    matchPercentage: 0,
    finalScore: 0,
  }));

  const maxRaw = Math.max(...scored.map((s) => s.rawScore), 1);

  const withPercentage = scored.map((s) => ({
    ...s,
    matchPercentage: Math.round(Math.max((s.rawScore / maxRaw) * 100, 0)),
  }));

  const ranked = withPercentage
    .map((s) => ({
      ...s,
      finalScore:
        s.matchPercentage * 0.7 +
        (s.anime.malScore / 10) * 100 * 0.2 +
        s.anime.popularity * 0.1,
    }))
    .sort((a, b) => b.finalScore - a.finalScore);

  return diversifyResults(ranked, 2);
}
