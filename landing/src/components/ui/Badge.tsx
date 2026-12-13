import { type ReactNode } from "react";

import { cn } from "@/lib/cn";

/** Надзаголовок секции: жёлтая подпись капсом (стиль варианта B). */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "mb-[18px] inline-flex items-center text-[13px] font-semibold tracking-[0.08em] text-primary-500 uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
