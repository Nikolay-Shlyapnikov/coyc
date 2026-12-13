import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { howContent } from "@/lib/content";

/** Блок 2 - консьерж-сервис: два пункта из текста блока и кнопка. */
export function HowItWorks() {
  const c = howContent;

  return (
    <section id="how" data-section="how" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="grid items-center gap-10 rounded-[28px] bg-surface p-12 max-md:p-7 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Badge>{c.badge}</Badge>
            <h2 className="section-title">{c.title}</h2>
            <Button asChild size="lg" variant="secondary" className="mt-9 max-sm:w-full">
              <PlatformLink path={c.action.path} goal={c.action.goal}>
                {c.action.label}
                <ArrowRight size={20} aria-hidden="true" />
              </PlatformLink>
            </Button>
          </div>

          <ul className="grid gap-3">
            {c.points.map((point) => (
              <li key={point.text} className="flex gap-4 rounded-[18px] bg-surface-muted p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-primary-500 text-on-primary">
                  <Icon name={point.icon} size={22} />
                </span>
                <p className="self-center text-[17px]">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
