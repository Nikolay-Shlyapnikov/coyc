import { env } from "./env";

/**
 * Цели Яндекс Метрики. Каждая CTA-кнопка лендинга отправляет свою цель,
 * id цели = значение из этого списка. В интерфейсе Метрики их нужно завести
 * как цели типа «JavaScript-событие» с тем же идентификатором.
 */
export const GOALS = {
  headerOrder: "cta_header_order",
  heroOrder: "cta_hero_order",
  heroVerify: "cta_hero_verify",
  heroPromo: "cta_hero_promo",
  heroConcierge: "cta_hero_concierge",
  directRequest: "cta_direct_request",
  concierge: "cta_concierge",
  verify: "cta_verify",
  promoNear: "cta_promo_near",
  bonusChoice: "cta_bonus_choice",
  points: "cta_points",
  purchases: "cta_purchases",
  finalRegister: "cta_final_register",
  mobileOrder: "cta_mobile_order",
  mobileContact: "cta_mobile_contact",
} as const;

export type GoalId = (typeof GOALS)[keyof typeof GOALS];

type YandexMetrika = (counterId: number, method: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    ym?: YandexMetrika;
  }
}

/** Отправляет цель, если счётчик подключён. Без Метрики — тихо ничего не делает. */
export function reachGoal(goal: GoalId): void {
  const id = env.yandexMetrikaId;
  if (id === null || typeof window === "undefined" || typeof window.ym !== "function") return;
  window.ym(id, "reachGoal", goal);
}
