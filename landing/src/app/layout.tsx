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
  title: "«СОУС» - Национальная Экосистема автоуслуг",
  description:
    "Нужны услуги автомойки и детейлинга поблизости? Один звонок или сообщение - и мы найдём лучшего исполнителя. Рядом с домом или работой. С понятной ценой. С гарантией.",
  openGraph: {
    title: "«СОУС» - Национальная Экосистема автоуслуг",
    description:
      "Один звонок или сообщение - и мы найдём лучшего исполнителя. С понятной ценой. С гарантией.",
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
