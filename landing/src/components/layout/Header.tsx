import Image from "next/image";

import logo from "@/assets/logo.png";
import { PlatformLink } from "@/components/PlatformLink";
import { buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";
import { headerContent } from "@/lib/content";

import { MobileMenu } from "./MobileMenu";
import { ScrollTopLink } from "./ScrollTopLink";

export function Header() {
  const { nav, cta } = headerContent;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-[14px]">
      <div className="container-page flex h-[var(--header-h)] items-center gap-5">
        <ScrollTopLink
          aria-label="СОУС, наверх"
          className="flex min-h-11 items-center gap-2.5 rounded-[var(--radius-control)] font-display text-[19px] font-bold tracking-[0.02em]"
        >
          <Image src={logo} alt="" width={32} height={32} priority />
          СОУС
        </ScrollTopLink>

        <nav aria-label="Разделы" className="ml-auto hidden gap-0.5 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[10px] px-3.5 py-2.5 text-[15px] text-subtle transition-colors hover:bg-surface hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <PlatformLink
          path={cta.path}
          goal={cta.goal}
          className={cn(
            buttonClasses({ size: "sm" }),
            "ml-auto whitespace-nowrap max-sm:hidden lg:ml-0",
          )}
        >
          {cta.label}
        </PlatformLink>

        <MobileMenu />
      </div>
    </header>
  );
}
