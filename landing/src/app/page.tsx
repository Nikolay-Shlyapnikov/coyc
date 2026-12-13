import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import { ClosingCta } from "./_components/ClosingCta";
import { DirectRequest } from "./_components/DirectRequest";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { MobileBar } from "./_components/MobileBar";
import { Perks } from "./_components/Perks";
import { Prices } from "./_components/Prices";
import { Purchases } from "./_components/Purchases";
import { WhyUs } from "./_components/WhyUs";

/**
 * Лендинг для автовладельцев (реклама в РСЯ).
 * 11 блоков из технического задания с правками для рекламы: сначала подбор,
 * гарантии и проверка исполнителей, потом выгоды, прямые заявки и закупки. Палитра - вариант B.
 */
export default function LandingPage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <HowItWorks />
        <Prices />
        <WhyUs />
        <Perks />
        <DirectRequest />
        <Purchases />
        <ClosingCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
