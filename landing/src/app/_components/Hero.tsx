import { ArrowRight, Quote } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Button } from "@/components/ui";
import { heroContent } from "@/lib/content";

/** Блок 1 - первый экран: вопрос, обещание, главная кнопка и слоган. */
export function Hero() {
  const h = heroContent;

  return (
    <section id="hero" data-section="hero" className="pt-3 pb-10 text-center md:pt-10 md:pb-24">
      <div className="container-page">
        <p className="inline-flex flex-col items-center rounded-[18px] border border-primary-500 bg-primary-500/10 px-5 py-2.5 text-[15px] leading-snug text-foreground max-sm:px-4 max-sm:text-[13px] max-[360px]:px-3 max-[360px]:text-[12px]">
          {h.brand.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>

        <h1 className="mx-auto mt-4 max-w-[920px] md:mt-6 text-[clamp(32px,5vw,64px)] leading-[1.04]">
          {h.title}
        </h1>
        <p className="lead mx-auto max-w-[760px] max-sm:mt-3">{h.lead}</p>

        <Button asChild size="lg" className="mt-10 max-sm:mt-6 max-sm:w-full">
          <PlatformLink path={h.action.path} goal={h.action.goal}>
            {h.action.label}
            <ArrowRight size={20} aria-hidden="true" />
          </PlatformLink>
        </Button>

        <figure className="mx-auto mt-14 flex max-sm:mt-8 max-w-[860px] items-start gap-4 rounded-[var(--radius-card)] bg-surface p-7 text-left max-sm:p-5">
          <Quote size={28} aria-hidden="true" className="shrink-0 text-primary-500" />
          <blockquote className="font-display text-[clamp(17px,1.8vw,21px)] leading-[1.4]">
            «{h.slogan}»
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
