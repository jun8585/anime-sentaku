import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sakura-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <div className="mb-6 text-6xl animate-float">🎬</div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
          <span className="text-gradient">アニメ選択</span>
        </h1>

        <p className="text-lg sm:text-xl text-surface-200 mb-3 leading-relaxed">
          あなたにぴったりのアニメを見つけよう
        </p>

        <p className="text-sm sm:text-base text-surface-200/60 mb-10 max-w-md mx-auto">
          いくつかの質問に答えるだけで、
          <br className="sm:hidden" />
          あなたの気分や好みに合った
          <br className="sm:hidden" />
          アニメをおすすめします
        </p>

        <Link
          href="/quiz"
          className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-bold rounded-2xl bg-gradient-to-r from-primary-600 to-sakura-600 text-white shadow-lg shadow-primary-600/25 hover:shadow-xl hover:shadow-primary-600/30 hover:scale-105 active:scale-100 transition-all duration-200"
        >
          <span>診断スタート</span>
          <span className="text-xl group-hover:translate-x-1 transition-transform">
            →
          </span>
        </Link>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-surface-200/40 text-sm">
          <div className="flex items-center gap-2">
            <span>📋</span>
            <span>5〜8問の質問</span>
          </div>
          <div className="flex items-center gap-2">
            <span>⏱️</span>
            <span>約1分で完了</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🎯</span>
            <span>50作品以上から厳選</span>
          </div>
        </div>
      </div>
    </main>
  );
}
