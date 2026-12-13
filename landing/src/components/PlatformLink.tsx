"use client";

import { type AnchorHTMLAttributes, type Ref, useSyncExternalStore } from "react";

import { env } from "@/lib/env";
import { type GoalId, reachGoal } from "@/lib/metrika";
import { withTrackingParams } from "@/lib/utm";

export interface PlatformLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** Путь на платформе, например `/orders`, или полный адрес `https://…`. */
  path: string;
  /** Цель Метрики, отправляется по клику. */
  goal?: GoalId;
  ref?: Ref<HTMLAnchorElement>;
}

// Адрес страницы не меняется после загрузки, подписка не нужна.
const noopSubscribe = () => () => {};
const getSearch = () => window.location.search;
const getServerSearch = () => "";

/**
 * Ссылка на платформу: добавляет к адресу UTM-метки и `yclid` текущей
 * страницы и отправляет цель Метрики. Статическая сборка рендерит чистый
 * адрес, метки дописываются после гидрации.
 */
export function PlatformLink({ path, goal, onClick, ref, ...props }: PlatformLinkProps) {
  const search = useSyncExternalStore(noopSubscribe, getSearch, getServerSearch);
  const href = withTrackingParams(
    /^https?:\/\//.test(path) ? path : `${env.platformUrl}${path}`,
    search,
  );

  return (
    <a
      ref={ref}
      href={href}
      onClick={(event) => {
        if (goal) reachGoal(goal);
        onClick?.(event);
      }}
      {...props}
    />
  );
}
