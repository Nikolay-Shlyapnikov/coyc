import { ArrowRight } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { purchasesContent } from "@/lib/content";

/** Блок 6 - коллективные закупки: текст и кнопка в каталог. */
export function Purchases() {
  const c = purchasesContent;

  return (
    <section id="purchases" data-section="purchases" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="rounded-[28px] bg-surface p-12 max-md:p-7 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <div className="min-w-0">
            <Badge>{c.badge}</Badge>
            <h2 className="section-title">{c.title}</h2>
            <p className="lead">{c.lead}</p>
          </div>
          <Button asChild size="lg" variant="ghost" className="mt-9 shrink-0 max-sm:w-full lg:mt-0">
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
