import { type ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Надзаголовок секции: жёлтая черта + подпись капсом (стиль варианта B). */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "mb-[18px] inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] text-primary-500 uppercase",
        "before:h-[3px] before:w-[22px] before:rounded-sm before:bg-primary-500 before:content-['']",
        className,
      )}
    >
      {children}
    </span>
  );
}
