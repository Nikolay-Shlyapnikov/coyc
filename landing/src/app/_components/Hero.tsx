import { ArrowRight, Quote } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Button } from "@/components/ui";
import { heroContent } from "@/lib/content";

/** Блок 1 — первый экран: вопрос, обещание, главная кнопка и слоган. */
export function Hero() {
  const h = heroContent;

  return (
    <section id="hero" data-section="hero" className="pt-14 pb-16 text-center md:pt-20 md:pb-24">
      <div className="container-page">
        <span className="inline-flex items-center rounded-full bg-surface px-4 py-2.5 text-[15px] text-subtle">
          {h.brand}
        </span>

        <h1 className="mx-auto mt-6 max-w-[920px] text-[clamp(32px,5vw,64px)] leading-[1.04]">
          {h.title}
        </h1>
        <p className="lead mx-auto max-w-[760px]">{h.lead}</p>

        <Button asChild size="lg" className="mt-10 max-sm:w-full">
          <PlatformLink path={h.action.path} goal={h.action.goal}>
            {h.action.label}
            <ArrowRight size={20} aria-hidden="true" />
          </PlatformLink>
        </Button>

        <figure className="mx-auto mt-14 flex max-w-[860px] items-start gap-4 rounded-[var(--radius-card)] bg-surface p-7 text-left max-sm:p-5">
          <Quote size={28} aria-hidden="true" className="shrink-0 text-primary-500" />
          <blockquote className="font-display text-[clamp(17px,1.8vw,21px)] leading-[1.4]">
            «{h.slogan}»
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
