"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

import { PlatformLink } from "@/components/PlatformLink";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";
import { headerContent } from "@/lib/content";

/**
 * Бургер-меню для телефона и планшета (до `lg`): якоря на блоки заказчика
 * и главная кнопка. Закрывается по ссылке, по Escape и по повторному нажатию.
 * Панель рендерится в body: у шапки backdrop-filter, внутри неё `fixed`
 * считался бы от шапки, а не от экрана.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { menu, cta } = headerContent;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        onClick={() => setOpen((v) => !v)}
        className="ml-auto grid size-11 sm:ml-2 shrink-0 place-items-center rounded-[var(--radius-control)] text-foreground transition-colors hover:bg-surface lg:hidden"
      >
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      {open &&
        createPortal(
          <div
            id={panelId}
            className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto bg-background lg:hidden"
          >
            <nav
              aria-label="Блоки страницы"
              className="container-page flex min-h-full flex-col py-4"
            >
              <ul className="grid">
                {menu.map((item) => (
                  <li key={item.href} className="border-b border-border">
                    <a
                      href={item.href}
                      onClick={close}
                      className="flex min-h-[52px] items-center justify-between gap-3 text-[17px] font-semibold"
                    >
                      {item.label}
                      <ArrowRight size={18} aria-hidden="true" className="text-muted" />
                    </a>
                  </li>
                ))}
              </ul>
              <PlatformLink
                path={cta.path}
                goal={cta.goal}
                onClick={close}
                className={cn(buttonClasses({ size: "lg" }), "mt-6 w-full")}
              >
                {cta.label}
              </PlatformLink>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
