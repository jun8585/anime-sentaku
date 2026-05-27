"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useRecommendations } from "@/hooks/use-recommendations";
import { AnimeCard } from "@/components/results/anime-card";

export default function ResultsPage() {
  const router = useRouter();
  const { recommendations, isLoading, hasData } = useRecommendations();

  useEffect(() => {
    if (!isLoading && !hasData) {
      router.replace("/");
    }
  }, [isLoading, hasData, router]);

  if (isLoading) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-float">🔮</div>
          <p className="text-surface-200 text-lg">分析中...</p>
        </div>
      </main>
    );
  }

  if (!hasData) return null;

  return (
    <main className="flex-1 py-8 sm:py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-sakura-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
            <span className="text-gradient">あなたへのおすすめ</span>
          </h1>
          <p className="text-surface-200/60">
            あなたの好みに合ったアニメを厳選しました
          </p>
        </div>

        <div className="space-y-4">
          {recommendations.map((scored, index) => (
            <AnimeCard
              key={scored.anime.id}
              scored={scored}
              rank={index + 1}
              delay={index * 150}
            />
          ))}
        </div>

        <div className="mt-10 text-center animate-fade-in-up" style={{ animationDelay: "800ms", animationFillMode: "forwards", opacity: 0 }}>
          <Link
            href="/quiz"
            onClick={() => {
              try {
                sessionStorage.removeItem("anime-sentaku-results");
              } catch {}
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-primary-600 to-sakura-600 hover:scale-105 active:scale-100 transition-all shadow-lg shadow-primary-600/20"
          >
            🔄 もう一度診断する
          </Link>

          <div className="mt-4">
            <Link
              href="/"
              className="text-surface-200/50 hover:text-surface-200 transition-colors text-sm"
            >
              トップに戻る
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
