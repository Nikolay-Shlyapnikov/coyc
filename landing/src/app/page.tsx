import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import { ClosingCta } from "./_components/ClosingCta";
import { DirectRequest } from "./_components/DirectRequest";
import { Faq } from "./_components/Faq";
import { Hero } from "./_components/Hero";
import { HowItWorks } from "./_components/HowItWorks";
import { MobileBar } from "./_components/MobileBar";
import { Perks } from "./_components/Perks";
import { Purchases } from "./_components/Purchases";
import { WhyUs } from "./_components/WhyUs";

/**
 * Лендинг для автовладельцев (реклама в РСЯ).
 * Порядок блоков — по списку заказчика, палитра — вариант B.
 */
export default function LandingPage() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <HowItWorks />
        <Perks />
        <Purchases />
        <DirectRequest />
        <WhyUs />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
