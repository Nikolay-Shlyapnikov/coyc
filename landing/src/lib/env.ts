/**
 * Публичная конфигурация лендинга. Все значения читаются на этапе сборки
 * (`NEXT_PUBLIC_*` подставляются в статический бандл), см. `.env.example`.
 */

const DEFAULT_PLATFORM_URL = "https://coyc.pro";
const DEFAULT_SITE_URL = "https://autoclan.pro";

function readYandexMetrikaId(raw: string | undefined): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export const env = {
  /** Платформа, на которую ведут все CTA. Без завершающего слэша. */
  platformUrl: (process.env.NEXT_PUBLIC_PLATFORM_URL || DEFAULT_PLATFORM_URL).replace(/\/+$/, ""),
  /** Счётчик Яндекс Метрики; `null` - Метрика выключена. */
  yandexMetrikaId: readYandexMetrikaId(process.env.NEXT_PUBLIC_YM_ID),
  /** Адрес самого лендинга: canonical, robots.txt, sitemap.xml. Без слэша в конце. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  /** Запрет индексации (демо и тестовые домены). */
  noindex: process.env.NEXT_PUBLIC_NOINDEX === "1",
} as const;
