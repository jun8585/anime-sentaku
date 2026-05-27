import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "アニメ選択 - あなたにぴったりのアニメを見つけよう",
  description:
    "いくつかの質問に答えるだけで、あなたの気分や好みにぴったりのアニメをおすすめします。",
  openGraph: {
    title: "アニメ選択 - あなたにぴったりのアニメを見つけよう",
    description:
      "いくつかの質問に答えるだけで、あなたの気分や好みにぴったりのアニメをおすすめします。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJP.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
