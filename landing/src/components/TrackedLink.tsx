"use client";

import type { ComponentPropsWithoutRef } from "react";

import { type GoalId, reachGoal } from "@/lib/metrika";

/** Обычная ссылка (телефон, мессенджер), которая при клике отправляет цель Метрики. */
export function TrackedLink({
  goal,
  onClick,
  ...props
}: ComponentPropsWithoutRef<"a"> & { goal: GoalId }) {
  return (
    <a
      {...props}
      onClick={(event) => {
        reachGoal(goal);
        onClick?.(event);
      }}
    />
  );
}
