import { env } from "./env";

/**
 * Цели Яндекс Метрики. Каждая CTA-кнопка лендинга отправляет свою цель,
 * id цели = значение из этого списка. В интерфейсе Метрики их нужно завести
 * как цели типа «JavaScript-событие» с тем же идентификатором.
 */
export const GOALS = {
  headerOrder: "cta_header_order",
  heroOrder: "cta_hero_order",
  pricesOrder: "cta_prices_order",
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
  phoneClick: "click_phone",
  messengerClick: "click_messenger",
  /** Общая цель «Нажал кнопку оставить заявку»: дублирует любую из LEAD_GOALS. */
  lead: "lead_click",
} as const;

export type GoalId = (typeof GOALS)[keyof typeof GOALS];

/** Кнопки, которые ведут к заявке: вместе со своей целью отправляют `lead_click`. */
const LEAD_GOALS: ReadonlySet<GoalId> = new Set([
  GOALS.headerOrder,
  GOALS.heroOrder,
  GOALS.pricesOrder,
  GOALS.mobileOrder,
  GOALS.directRequest,
  GOALS.concierge,
  GOALS.mobileContact,
  GOALS.finalRegister,
]);

type YandexMetrika = (counterId: number, method: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    ym?: YandexMetrika;
  }
}

/** Отправляет цель, если счётчик подключён. Без Метрики - тихо ничего не делает. */
export function reachGoal(goal: GoalId): void {
  const id = env.yandexMetrikaId;
  if (id === null || typeof window === "undefined" || typeof window.ym !== "function") return;
  window.ym(id, "reachGoal", goal);
  if (LEAD_GOALS.has(goal)) window.ym(id, "reachGoal", GOALS.lead);
}
