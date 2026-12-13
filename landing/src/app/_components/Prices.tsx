import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { pricesContent } from "@/lib/content";

/** Цены: четыре ориентира стоимости, пояснение и кнопка подбора. */
export function Prices() {
  const c = pricesContent;

  return (
    <section id="prices" data-section="prices" className="pb-16 md:pb-24">
      <div className="container-page">
        <Badge>{c.badge}</Badge>
        <h2 className="section-title">{c.title}</h2>

        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((item) => (
            <li
              key={item.name}
              className="flex min-w-0 flex-col gap-4 rounded-[var(--radius-card)] bg-surface p-6"
            >
              <span className="grid size-12 place-items-center rounded-[14px] bg-surface-muted text-primary-500">
                <Icon name={item.icon} size={24} />
              </span>
              <span className="text-[17px] font-semibold text-foreground">{item.name}</span>
              <b className="mt-auto font-display text-[clamp(24px,2.4vw,30px)] leading-none whitespace-nowrap text-primary-500">
                {item.price}
              </b>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
          <p className="max-w-[560px] text-[15px] text-muted">{c.note}</p>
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
