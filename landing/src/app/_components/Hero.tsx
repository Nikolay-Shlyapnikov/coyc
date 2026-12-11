import { ArrowRight, ShieldCheck } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { cn } from "@/lib/cn";
import { heroContent } from "@/lib/content";

/**
 * §1 — Первый экран. Заголовок и три сценария: подобрать исполнителя
 * (главный, жёлтая карточка), проверить исполнителя, сэкономить.
 */
export function Hero() {
  const h = heroContent;

  return (
    <section id="hero" data-section="hero" className="pt-14 pb-10 text-center md:pt-20">
      <div className="container-page">
        <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-[15px] text-subtle">
          <ShieldCheck size={18} className="text-primary-500" aria-hidden="true" />
          {h.badge}
        </span>

        <h1 className="mx-auto mt-6 max-w-[900px] text-[clamp(32px,5vw,64px)] leading-[1.04]">
          {h.titleStart} <span className="text-primary-500">{h.titleAccent}</span> {h.titleEnd}
        </h1>
        <p className="lead mx-auto">{h.lead}</p>

        <div className="mt-12 grid gap-4 text-left md:grid-cols-3">
          {h.choices.map((choice) => {
            const primary = "primary" in choice && choice.primary;
            return (
              <PlatformLink
                key={choice.path}
                path={choice.path}
                goal={choice.goal}
                className={cn(
                  "group relative flex flex-col gap-3 rounded-[24px] p-7 transition-transform duration-[var(--motion-base)] hover:-translate-y-1",
                  primary ? "bg-primary-500 text-on-primary" : "bg-surface hover:bg-surface-muted",
                )}
              >
                {primary && (
                  <span className="absolute top-6 right-6 rounded-full bg-on-primary px-3 py-1 text-xs font-semibold text-primary-500">
                    {h.primaryHint}
                  </span>
                )}
                <span
                  className={cn(
                    "grid size-[52px] place-items-center rounded-[14px]",
                    primary
                      ? "bg-on-primary text-primary-500"
                      : "bg-surface-muted text-primary-500",
                  )}
                >
                  <Icon name={choice.icon} size={24} />
                </span>
                <h3 className="mt-2 text-[22px] leading-[1.15]">{choice.title}</h3>
                <p className={cn("text-base", primary ? "text-on-primary/75" : "text-subtle")}>
                  {choice.text}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold">
                  {choice.label}
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-[var(--motion-base)] group-hover:translate-x-1"
                  />
                </span>
              </PlatformLink>
            );
          })}
        </div>

        <p className="mt-6 text-subtle">
          {h.concierge.before}{" "}
          <PlatformLink
            path={h.concierge.link.path}
            goal={h.concierge.link.goal}
            className="font-semibold text-primary-500 underline-offset-4 hover:underline"
          >
            {h.concierge.link.label}
          </PlatformLink>
          {h.concierge.after}
        </p>
      </div>
    </section>
  );
}
