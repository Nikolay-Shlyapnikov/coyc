import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { Badge } from "@/components/ui";
import { perksContent } from "@/lib/content";

/** Блоки 3-5 - акции рядом, выгода на выбор, бонусы. Иллюстрация-кошелёк без сумм. */
export function Perks() {
  const c = perksContent;

  return (
    <section id="perks" data-section="perks" className="pb-16 md:pb-24">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-12">
          {c.items.map((item) => (
            <article
              key={item.badge}
              id={item.id}
              className="flex gap-5 max-sm:flex-col max-sm:gap-4"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-[16px] bg-surface text-primary-500">
                <Icon name={item.icon} size={26} />
              </span>
              <div>
                <Badge>{item.badge}</Badge>
                <h2 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15]">{item.title}</h2>
                {item.paragraphs.map((text) => (
                  <p key={text} className="mt-3 text-[17px] text-subtle">
                    {text}
                  </p>
                ))}
                <PlatformLink
                  path={item.action.path}
                  goal={item.action.goal}
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-500 transition-colors hover:text-primary-400"
                >
                  {item.action.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </PlatformLink>
              </div>
            </article>
          ))}
        </div>

        <div className="min-w-0 lg:sticky lg:top-[calc(var(--header-h)+24px)]">
          <Wallet />
        </div>
      </div>
    </section>
  );
}

function Wallet() {
  const w = perksContent.wallet;

  return (
    <div aria-hidden="true" className="rounded-[28px] bg-surface p-7 max-sm:p-4">
      <div className="rounded-[22px] bg-primary-500 p-6 text-on-primary max-sm:p-5">
        <div className="flex justify-between text-sm font-semibold opacity-75">
          <span>{w.caption}</span>
          <span>СОУС</span>
        </div>
        <div className="mt-3 flex items-baseline gap-2 whitespace-nowrap">
          <span className="font-display text-[clamp(24px,3vw,44px)] max-[360px]:text-[21px] leading-none font-bold">
            {w.points}
          </span>
          <span className="font-semibold max-sm:text-[13px] max-[360px]:text-[12px]">
            {w.pointsLabel}
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {[w.cashback, w.limit].map((item) => (
          <div key={item.label} className="rounded-[14px] bg-surface-muted p-4 text-sm text-muted">
            {item.label}
            <b className="mt-1 block text-[18px] text-foreground">{item.value}</b>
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
