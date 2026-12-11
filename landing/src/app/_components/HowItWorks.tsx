import { ArrowRight, Send } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { howContent } from "@/lib/content";

/** §2 — Консьерж: 4 шага и альтернатива «опубликовать заявку самому». */
export function HowItWorks() {
  const c = howContent;

  return (
    <section id="how" data-section="how" className="section-y">
      <div className="container-page">
        <div className="text-center">
          <Badge>{c.badge}</Badge>
          <h2 className="section-title">{c.title}</h2>
          <p className="lead mx-auto">{c.lead}</p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((step, i) => (
            <li key={step.title} className="rounded-[var(--radius-card)] bg-surface p-7">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-[12px] bg-surface-muted font-display text-[15px] font-bold text-primary-500"
              >
                {i + 1}
              </span>
              <h3 className="mt-5 text-[19px] leading-[1.2]">{step.title}</h3>
              <p className="mt-2 text-base text-subtle">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-col items-stretch justify-between gap-5 rounded-[var(--radius-card)] border border-dashed border-surface-hover p-7 sm:flex-row sm:items-center">
          <div>
            <b className="text-[19px]">{c.selfService.title}</b>
            <p className="mt-1 text-subtle">{c.selfService.text}</p>
          </div>
          <Button asChild variant="secondary">
            <PlatformLink path={c.selfService.action.path} goal={c.selfService.action.goal}>
              <Send size={20} aria-hidden="true" />
              {c.selfService.action.label}
            </PlatformLink>
          </Button>
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild size="lg" className="max-sm:w-full">
            <PlatformLink path={c.action.path} goal={c.action.goal}>
              {c.action.label}
              <ArrowRight size={20} aria-hidden="true" />
            </PlatformLink>
          </Button>
        </div>
      </div>
    </section>
  );
}
