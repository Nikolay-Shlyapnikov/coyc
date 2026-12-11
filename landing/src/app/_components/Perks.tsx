import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { perksContent } from "@/lib/content";

/** §4 — Выгоды: список и иллюстрация-кошелёк (цифры условные). */
export function Perks() {
  const c = perksContent;
  const [promoAction, pointsAction] = c.actions;

  return (
    <section id="perks" data-section="perks" className="section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Badge>{c.badge}</Badge>
          <h2 className="section-title">{c.title}</h2>

          <ul className="mt-9 grid gap-5">
            {c.items.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-surface text-primary-500">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <b className="font-semibold">{item.title}</b>
                  <p className="text-base text-subtle">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="max-sm:w-full">
              <PlatformLink path={promoAction.path} goal={promoAction.goal}>
                {promoAction.label}
                <ArrowRight size={20} aria-hidden="true" />
              </PlatformLink>
            </Button>
            <Button asChild size="lg" variant="secondary" className="max-sm:w-full">
              <PlatformLink path={pointsAction.path} goal={pointsAction.goal}>
                {pointsAction.label}
              </PlatformLink>
            </Button>
          </div>
        </div>

        <Wallet />
      </div>
    </section>
  );
}

function Wallet() {
  const w = perksContent.wallet;

  return (
    <div aria-hidden="true" className="rounded-[28px] bg-surface p-7 max-sm:p-5">
      <div className="rounded-[22px] bg-primary-500 p-6 text-on-primary">
        <div className="flex justify-between text-sm font-semibold opacity-75">
          <span>{w.caption}</span>
          <span>СОУС</span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-[clamp(40px,5vw,56px)] leading-none font-bold tabular-nums">
            {w.points}
          </span>
          <span className="font-semibold">{w.pointsLabel}</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {[w.cashback, w.limit].map((item) => (
          <div key={item.label} className="rounded-[14px] bg-surface-muted p-4 text-sm text-muted">
            {item.label}
            <b className="mt-1 block text-[22px] text-foreground tabular-nums">{item.value}</b>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2">
        {w.nearby.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 rounded-[14px] bg-surface-muted px-4 py-3.5 text-[15px]"
          >
            <span className="flex items-center gap-2.5 text-subtle">
              <Icon name={item.icon} size={18} className="text-primary-500" />
              {item.label}
            </span>
            <b className="whitespace-nowrap text-primary-500">{item.value}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
