export type Genre =
  | "action"
  | "adventure"
  | "comedy"
  | "drama"
  | "fantasy"
  | "horror"
  | "mystery"
  | "romance"
  | "sci-fi"
  | "slice-of-life"
  | "sports"
  | "thriller"
  | "mecha"
  | "supernatural"
  | "music"
  | "psychological";

export type Mood =
  | "light-hearted"
  | "dark"
  | "emotional"
  | "thrilling"
  | "relaxing"
  | "thought-provoking"
  | "epic"
  | "wholesome"
  | "intense"
  | "melancholic"
  | "uplifting";

export type Theme =
  | "isekai"
  | "time-travel"
  | "school-life"
  | "military"
  | "supernatural"
  | "post-apocalyptic"
  | "space"
  | "martial-arts"
  | "magic"
  | "gaming"
  | "cooking"
  | "music"
  | "detective"
  | "survival"
  | "tournament"
  | "political"
  | "coming-of-age"
  | "workplace"
  | "historical"
  | "cyberpunk";

export type TargetAudience =
  | "shounen"
  | "seinen"
  | "shoujo"
  | "josei"
  | "general";

export type StoryComplexity = "simple" | "moderate" | "complex";

export type Era = "classic" | "2010s" | "recent";

export type EpisodeCategory = "short" | "medium" | "long" | "movie";

export interface AnimeTitle {
  ja: string;
  en: string;
  romaji: string;
}

export interface StreamingLinks {
  crunchyroll?: string;
  netflix?: string;
  amazonPrime?: string;
  dAnime?: string;
}

export interface AnimeEntry {
  id: string;
  title: AnimeTitle;
  synopsis: string;
  year: number;
  episodes: number;
  totalEpisodes: number;
  malScore: number;
  malUrl: string;
  imageUrl: string;
  genres: Genre[];
  mood: Mood[];
  themes: Theme[];
  targetAudience: TargetAudience[];
  storyComplexity: StoryComplexity;
  era: Era;
  episodeCategory: EpisodeCategory;
  studios: string[];
  popularity: number;
  streamingLinks?: StreamingLinks;
}

export interface ScoreModifier {
  attribute: string;
  attributeType:
    | "genre"
    | "mood"
    | "theme"
    | "audience"
    | "complexity"
    | "era"
    | "episodes";
  weight: number;
}

export interface Answer {
  id: string;
  text: string;
  emoji?: string;
  description?: string;
  scoreModifiers: ScoreModifier[];
}

export interface QuestionCondition {
  questionId: string;
  answerId: string | string[];
  operator: "includes" | "excludes";
}

export type QuestionCategory =
  | "current-mood"
  | "genre"
  | "mood-atmosphere"
  | "episodes"
  | "era"
  | "complexity"
  | "audience"
  | "themes";

export interface Question {
  id: string;
  text: string;
  subtitle?: string;
  type: "single" | "multi";
  maxSelections?: number;
  category: QuestionCategory;
  answers: Answer[];
  condition?: QuestionCondition;
  priority: number;
}

export interface ScoringState {
  attributeScores: Record<string, number>;
  hardFilters: {
    episodeCategory?: EpisodeCategory | "any";
    era?: Era | "any";
  };
}

export interface QuizState {
  currentStep: number;
  answers: Record<string, string[]>;
  scoringState: ScoringState;
  questionSequence: string[];
  isComplete: boolean;
}

export interface ScoredAnime {
  anime: AnimeEntry;
  rawScore: number;
  matchPercentage: number;
  finalScore: number;
}
