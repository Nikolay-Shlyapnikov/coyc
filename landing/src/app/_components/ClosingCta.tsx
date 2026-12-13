import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/Icon";
import { PlatformLink } from "@/components/PlatformLink";
import { closingContent } from "@/lib/content";

/** Блок 11 - итог на жёлтом фоне: четыре пункта, вывод и кнопка регистрации. */
export function ClosingCta() {
  const c = closingContent;

  return (
    <section data-section="closing" className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[32px] bg-primary-500 px-12 py-16 text-center text-on-primary max-sm:px-5 max-sm:py-12">
          <ul className="flex flex-wrap justify-center gap-2">
            {c.ticks.map((tick) => (
              <li
                key={tick.label}
                className="inline-flex items-center gap-2 rounded-full bg-on-primary/10 px-4 py-2.5 text-[15px] font-semibold"
              >
                <Icon name={tick.icon} size={18} />
                {tick.label}
              </li>
            ))}
          </ul>
          <h2 className="section-title mx-auto mt-8 max-w-[860px]">{c.title}</h2>
          <PlatformLink
            path={c.action.path}
            goal={c.action.goal}
            className="mt-10 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-[var(--radius-control)] bg-on-primary px-[26px] font-semibold text-foreground transition-colors hover:bg-surface-hover max-sm:w-full"
          >
            {c.action.label}
            <ArrowRight size={20} aria-hidden="true" />
          </PlatformLink>
        </div>
      </div>
    </section>
  );
}
