import { Send } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { directContent } from "@/lib/content";

/** Блок 7 — прямые заявки: опубликовать запрос и выбрать из откликов. */
export function DirectRequest() {
  const c = directContent;

  return (
    <section id="direct" data-section="direct" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="flex flex-col items-stretch justify-between gap-6 rounded-[var(--radius-card)] border border-dashed border-surface-hover p-8 max-sm:p-6 md:flex-row md:items-center">
          <div>
            <Badge>{c.badge}</Badge>
            <h2 className="text-[clamp(24px,2.6vw,32px)] leading-[1.15]">{c.title}</h2>
            <p className="mt-3 max-w-[680px] text-[17px] text-subtle">{c.text}</p>
          </div>
          <Button asChild size="lg" variant="secondary" className="shrink-0">
            <PlatformLink path={c.action.path} goal={c.action.goal}>
              <Send size={20} aria-hidden="true" />
              {c.action.label}
            </PlatformLink>
          </Button>
        </div>
      </div>
    </section>
  );
}
