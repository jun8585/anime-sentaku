import type {
  Genre,
  Mood,
  Theme,
  TargetAudience,
  StoryComplexity,
  Era,
  EpisodeCategory,
} from "@/lib/types";

export const GENRES: Genre[] = [
  "action",
  "adventure",
  "comedy",
  "drama",
  "fantasy",
  "horror",
  "mystery",
  "romance",
  "sci-fi",
  "slice-of-life",
  "sports",
  "thriller",
  "mecha",
  "supernatural",
  "music",
  "psychological",
];

export const MOODS: Mood[] = [
  "light-hearted",
  "dark",
  "emotional",
  "thrilling",
  "relaxing",
  "thought-provoking",
  "epic",
  "wholesome",
  "intense",
  "melancholic",
  "uplifting",
];

export const THEMES: Theme[] = [
  "isekai",
  "time-travel",
  "school-life",
  "military",
  "supernatural",
  "post-apocalyptic",
  "space",
  "martial-arts",
  "magic",
  "gaming",
  "cooking",
  "music",
  "detective",
  "survival",
  "tournament",
  "political",
  "coming-of-age",
  "workplace",
  "historical",
  "cyberpunk",
];

export const TARGET_AUDIENCES: TargetAudience[] = [
  "shounen",
  "seinen",
  "shoujo",
  "josei",
  "general",
];

export const STORY_COMPLEXITIES: StoryComplexity[] = [
  "simple",
  "moderate",
  "complex",
];

export const ERAS: Era[] = ["classic", "2010s", "recent"];

export const EPISODE_CATEGORIES: EpisodeCategory[] = [
  "short",
  "medium",
  "long",
  "movie",
];

export const GENRE_LABELS: Record<Genre, string> = {
  action: "アクション",
  adventure: "冒険",
  comedy: "コメディ",
  drama: "ドラマ",
  fantasy: "ファンタジー",
  horror: "ホラー",
  mystery: "ミステリー",
  romance: "恋愛",
  "sci-fi": "SF",
  "slice-of-life": "日常",
  sports: "スポーツ",
  thriller: "サスペンス",
  mecha: "ロボット",
  supernatural: "超自然",
  music: "音楽",
  psychological: "サイコロジカル",
};

export const MOOD_LABELS: Record<Mood, string> = {
  "light-hearted": "明るい",
  dark: "ダーク",
  emotional: "感動",
  thrilling: "スリリング",
  relaxing: "リラックス",
  "thought-provoking": "考えさせられる",
  epic: "壮大",
  wholesome: "ほのぼの",
  intense: "熱い",
  melancholic: "切ない",
  uplifting: "元気が出る",
};
