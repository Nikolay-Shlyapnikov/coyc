import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { Badge, Button } from "@/components/ui";
import { whyContent } from "@/lib/content";

/** Блоки 8–10 — цена и гарантия, верификация, сообщество: три карточки. */
export function WhyUs() {
  const c = whyContent;

  return (
    <section id="why" data-section="why" className="pb-16 md:pb-24">
      <div className="container-page grid gap-4 lg:grid-cols-3">
        {c.items.map((item) => (
          <article
            key={item.badge}
            id={item.id}
            className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-surface p-8 max-sm:p-6"
          >
            <span className="grid size-12 place-items-center rounded-[14px] bg-surface-muted text-primary-500">
              <Icon name={item.icon} size={22} />
            </span>
            <Badge className="mt-6">{item.badge}</Badge>
            <h2 className="text-[clamp(22px,2.2vw,26px)] leading-[1.2]">{item.title}</h2>
            <p className="mt-3 text-subtle">{item.text}</p>
            {"action" in item && (
              <div className="mt-auto pt-7">
                <Button asChild variant="ghost" className="max-sm:w-full">
                  <PlatformLink path={item.action.path} goal={item.action.goal}>
                    {item.action.label}
                    <ArrowRight size={20} aria-hidden="true" />
                  </PlatformLink>
                </Button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
