import { ArrowRight } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { purchasesContent } from "@/lib/content";

/** Блок 6 — коллективные закупки (цены в иллюстрации условные). */
export function Purchases() {
  const c = purchasesContent;

  return (
    <section id="purchases" data-section="purchases" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="grid items-center gap-10 rounded-[28px] bg-surface p-12 max-md:p-7 lg:grid-cols-2">
          <div className="min-w-0">
            <Badge>{c.badge}</Badge>
            <h2 className="section-title">{c.title}</h2>
            <p className="lead">{c.lead}</p>
            <Button asChild size="lg" variant="ghost" className="mt-9 max-sm:w-full">
              <PlatformLink path={c.action.path} goal={c.action.goal}>
                {c.action.label}
                <ArrowRight size={20} aria-hidden="true" />
              </PlatformLink>
            </Button>
          </div>

          <div aria-hidden="true" className="grid gap-2 sm:grid-cols-2">
            {c.items.map((item) => (
              <div key={item.name} className="rounded-[16px] bg-surface-muted p-5">
                <b className="block font-semibold">{item.name}</b>
                <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                  <s className="text-muted">{item.oldPrice}</s>
                  <em className="font-display text-[22px] font-bold text-primary-500 not-italic">
                    {item.price}
                  </em>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
