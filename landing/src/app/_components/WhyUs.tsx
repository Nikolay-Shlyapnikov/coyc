import { ArrowRight, Check, Users, X } from "lucide-react";
import Image from "next/image";

import logo from "@/assets/logo.png";
import { PlatformLink } from "@/components/PlatformLink";
import { Button } from "@/components/ui";
import { whyContent } from "@/lib/content";

/** §6 — Цена и гарантия, проверка, защита: сравнение «сами» и «с СОУС» + сообщество. */
export function WhyUs() {
  const c = whyContent;

  return (
    <section id="why" data-section="why" className="section-y">
      <div className="container-page">
        <h2 className="section-title mx-auto max-w-[820px] text-center">{c.title}</h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-surface p-8 max-sm:p-6">
            <h3 className="text-[22px] text-muted">{c.alone.title}</h3>
            <ul className="mt-6 grid gap-5">
              {c.alone.items.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <X size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-danger" />
                  <span>
                    <b className="block font-semibold">{item.title}</b>
                    <span className="text-base text-muted">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-[var(--radius-card)] bg-surface p-8 shadow-[inset_0_0_0_1.5px_var(--color-primary-500)] max-sm:p-6">
            <h3 className="flex items-center gap-2.5 text-[22px]">
              <Image src={logo} alt="" width={28} height={28} />
              {c.withUs.title}
            </h3>
            <ul className="mt-6 grid gap-5">
              {c.withUs.items.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <Check size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
                  <span>
                    <b className="block font-semibold">{item.title}</b>
                    <span className="text-base text-subtle">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Button asChild variant="ghost" className="mt-8 self-start max-sm:w-full">
              <PlatformLink path={c.withUs.action.path} goal={c.withUs.action.goal}>
                {c.withUs.action.label}
                <ArrowRight size={20} aria-hidden="true" />
              </PlatformLink>
            </Button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 rounded-[var(--radius-card)] bg-surface p-6">
          <span className="grid size-[52px] shrink-0 place-items-center rounded-[14px] bg-primary-500 text-on-primary">
            <Users size={24} aria-hidden="true" />
          </span>
          <p className="text-subtle">
            <b className="text-foreground">{c.community.title}</b> {c.community.text}
          </p>
        </div>
      </div>
    </section>
  );
}
