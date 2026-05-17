import type { Metadata } from "next";
import { Noto_Sans_JP, Fredoka } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  weight: ["700", "900"],
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
});

const fredoka = Fredoka({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-fredoka",
});

export const metadata: Metadata = {
  title: " たんじょうびカウントダウン🌈",
  description: "家族の誕生日を楽しくカウントダウン！",
  icons: {
    icon: '/favicon.ico',
    apple: '/icon.png',
  },
  robots: {
    index: false,
    follow: false,
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSansJP.variable} ${fredoka.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
