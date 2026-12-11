import { Send } from "lucide-react";

import { PlatformLink } from "@/components/PlatformLink";
import { Button } from "@/components/ui";
import { directContent } from "@/lib/content";

/** §5 — Прямые заявки: опубликовать запрос и выбрать из откликов. */
export function DirectRequest() {
  const c = directContent;

  return (
    <section data-section="direct" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="flex flex-col items-stretch justify-between gap-6 rounded-[var(--radius-card)] border border-dashed border-surface-hover p-8 max-sm:p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-[clamp(22px,2.4vw,28px)] leading-[1.2]">{c.title}</h2>
            <p className="mt-2 max-w-[640px] text-subtle">{c.text}</p>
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
