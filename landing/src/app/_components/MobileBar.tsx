"use client";

import { MessageSquare, Phone } from "lucide-react";
import { useEffect, useRef } from "react";

import { PlatformLink } from "@/components/PlatformLink";
import { TrackedLink } from "@/components/TrackedLink";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";
import { mobileBarContent } from "@/lib/content";
import { GOALS } from "@/lib/metrika";

/**
 * Нижняя панель на телефоне: появляется, когда первый экран ушёл из вида.
 * Видимость переключается атрибутом на DOM-узле, без setState в эффекте
 * (правило `react-hooks/set-state-in-effect`).
 */
export function MobileBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const c = mobileBarContent;

  useEffect(() => {
    const bar = barRef.current;
    const hero = document.getElementById("hero");
    if (!bar || !hero || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      bar.dataset.visible = String(!entry?.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={barRef}
      data-visible="false"
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-border bg-background/90 px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur-[14px] lg:hidden",
        "translate-y-[110%] transition-transform duration-300 ease-[var(--ease-standard)] data-[visible=true]:translate-y-0",
      )}
    >
      <PlatformLink
        path={c.primary.path}
        goal={c.primary.goal}
        className={cn(buttonClasses(), "flex-1")}
      >
        {c.primary.label}
      </PlatformLink>
      <PlatformLink
        path={c.contact.path}
        goal={c.contact.goal}
        aria-label={c.contact.label}
        className={buttonClasses({ variant: "ghost", iconOnly: true })}
      >
        <MessageSquare size={20} aria-hidden="true" />
      </PlatformLink>
      <TrackedLink
        goal={GOALS.phoneClick}
        href={c.phone.href}
        aria-label={c.phone.label}
        className={buttonClasses({ variant: "ghost", iconOnly: true })}
      >
        <Phone size={20} aria-hidden="true" />
      </TrackedLink>
    </div>
  );
}
