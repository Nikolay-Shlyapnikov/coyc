import type { Metadata, Viewport } from "next";
import { Inter, Unbounded } from "next/font/google";

import "./globals.css";
import { YandexMetrika } from "@/components/analytics/YandexMetrika";
import { env } from "@/lib/env";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  display: "swap",
  weight: ["600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#101113",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "СОУС — проверенные автомойки и детейлинг без сюрпризов в чеке",
  description:
    "Подберём проверенную автомойку или детейлинг рядом, зафиксируем цену до начала работ и поможем в споре. Акции рядом, баллы и кешбэк.",
  openGraph: {
    title: "СОУС — проверенные автомойки и детейлинг",
    description: "Подбор исполнителя, фиксированная цена и защита в спорах.",
    type: "website",
    locale: "ru_RU",
  },
  ...(env.noindex && { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${inter.variable} ${unbounded.variable}`}>
      <body className="antialiased">
        <YandexMetrika />
        {children}
      </body>
    </html>
  );
}
