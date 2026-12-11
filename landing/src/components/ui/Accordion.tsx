"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { type ComponentPropsWithoutRef, type ComponentRef, forwardRef } from "react";

import { cn } from "@/lib/cn";

/** Тот же Radix-аккордеон, что `src/components/ui/Accordion.tsx` платформы. */
export const Accordion = AccordionPrimitive.Root;

export const AccordionItem = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Item>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn("rounded-[var(--radius-card)] bg-surface", className)}
      {...props}
    />
  );
});

export const AccordionTrigger = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn(
          "flex min-h-11 flex-1 items-center justify-between gap-4 rounded-[var(--radius-card)] px-6 py-5 text-left text-[17px] font-semibold",
          "transition-colors duration-[var(--motion-base)] hover:text-primary-500",
          "focus:outline-none focus-visible:shadow-[var(--shadow-focus)]",
          "[&[data-state=open]>svg]:rotate-180",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDown
          size={22}
          aria-hidden="true"
          className="shrink-0 text-primary-500 transition-transform duration-[var(--motion-base)] ease-[var(--ease-standard)]"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
});

export const AccordionContent = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Content>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(function AccordionContent({ className, children, ...props }, ref) {
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className={cn("overflow-hidden text-base text-subtle", className)}
      {...props}
    >
      <div className="px-6 pb-6">{children}</div>
    </AccordionPrimitive.Content>
  );
});
