# СОУС - лендинг для автовладельцев

Рекламный лендинг (РСЯ) на отдельном домене. Все кнопки ведут на платформу
coyc.pro и переносят туда UTM-метки.

Стек и соглашения взяты из `sous-platform`, чтобы код был знаком той же
команде: Next.js 16 (App Router), React 19 + React Compiler, Tailwind CSS 4,
Radix UI, lucide-react, тот же `tsconfig` (strict, `exactOptionalPropertyTypes`),
те же правила ESLint и Prettier.

## Команды

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в out/
npm run check-all  # typecheck + lint + prettier
```

Node 20 (`.nvmrc`), как на платформе.

## Структура

```
src/
├── app/
│   ├── layout.tsx            # шрифты, метаданные, Метрика
│   ├── page.tsx              # порядок блоков
│   ├── globals.css           # токены (@theme) и базовые стили
│   └── _components/          # 11 блоков ТЗ (номера по ТЗ), порядок на
│                             # странице: Hero (1), HowItWorks (2),
│                             # Prices (по рекомендации маркетолога), WhyUs (8-10),
│                             # Perks (3-5), DirectRequest (7),
│                             # Purchases (6), ClosingCta (11); плюс MobileBar
├── components/
│   ├── ui/                   # Button, Accordion, Badge (API как в UI-ките платформы)
│   ├── layout/               # Header, Footer
│   ├── analytics/            # YandexMetrika
│   ├── PlatformLink.tsx      # ссылка на coyc.pro: UTM + цель Метрики
│   └── Icon.tsx              # иконки по имени из content.ts
├── lib/
│   ├── content.ts            # ВСЕ тексты лендинга
│   ├── metrika.ts            # список целей и reachGoal()
│   ├── utm.ts                # перенос utm_* и yclid
│   ├── env.ts                # NEXT_PUBLIC_* настройки
│   └── cn.ts
└── assets/logo.png
```

Раскладка та же, что описана в `src/components/ui/README.md` платформы:
атомы в `components/ui`, общие компоненты в `components`, блоки конкретной
страницы в `app/_components`. Тексты меняются только в `lib/content.ts`,
как `src/app/concept/lib/content.ts` на платформе.

## Настройки

Скопируйте `.env.example` в `.env.local`.

| Переменная                 | Назначение                                              |
| -------------------------- | ------------------------------------------------------- |
| `NEXT_PUBLIC_PLATFORM_URL` | Куда ведут кнопки, по умолчанию `https://coyc.pro`      |
| `NEXT_PUBLIC_YM_ID`        | Номер счётчика Метрики. Пусто - Метрика не подключается |
| `NEXT_PUBLIC_SITE_URL`     | Адрес лендинга для canonical, robots.txt и sitemap.xml  |
| `NEXT_PUBLIC_NOINDEX`      | `1` - запрет индексации (тестовый домен)                |
| `NEXT_PUBLIC_BASE_PATH`    | Только для размещения в подпапке                        |

## Яндекс Метрика

Код счётчика такой же, как в `src/components/DeferredAnalytics.tsx`
платформы (webvisor, карта кликов, trackLinks, accurateTrackBounce). Разница
одна: на лендинге счётчик грузится сразу, без задержки в 5 секунд, иначе
быстрые уходы из рекламы не попадут в визиты.

Каждая кнопка отправляет цель. В Метрике их нужно создать как цели типа
«JavaScript-событие» с этими идентификаторами (`src/lib/metrika.ts`):

| Цель                 | Кнопка                                                         |
| -------------------- | -------------------------------------------------------------- |
| `cta_header_order`   | Шапка: «Подобрать исполнителя»                                 |
| `cta_hero_order`     | Блок 1: «Заказать услугу подбор исполнителя»                   |
| `cta_concierge`      | Блок 2: «Поручить подбор консьержу»                            |
| `cta_promo_near`     | Блок 3: «Показать акции рядом»                                 |
| `cta_bonus_choice`   | Блок 4: «Выбрать мой бонус»                                    |
| `cta_points`         | Блок 5: «Начать копить баллы»                                  |
| `cta_purchases`      | Блок 6: «Смотреть каталог закупок»                             |
| `cta_direct_request` | Блок 7: «Опубликовать заявку»                                  |
| `cta_verify`         | Блок 9: «Проверить исполнителя»                                |
| `cta_final_register` | Блок 11: «Получить подбор и защиту»                            |
| `cta_mobile_order`   | Нижняя панель на телефоне: «Подобрать исполнителя»             |
| `cta_mobile_contact` | Нижняя панель на телефоне: консьерж                            |
| `click_phone`        | Клик по телефону: подвал и нижняя панель                       |
| `click_messenger`    | Клик по Telegram, VK или MAX в подвале                         |
| `cta_prices_order`   | Блок «Цены»: «Подобрать исполнителя»                           |
| `lead_click`         | Общая: любая кнопка заявки или консьержа (дублирует свою цель) |

Если лендинг пишет в счётчик платформы (110335010), в его настройках не
должен стоять фильтр «Принимать данные только с указанных адресов», либо
туда нужно добавить домен лендинга.

## Размещение

`npm run build` создаёт папку `out/` с готовыми HTML, CSS и JS, а также
`robots.txt` и `sitemap.xml`. Node.js на хостинге не нужен.

Боевой адрес: https://autoclan.pro (виртуальный хостинг Рег.ру, nginx отдаёт
статику). Корень сайта на сервере: `~/www/autoclan.pro`. Сборка для него:

```sh
NEXT_PUBLIC_YM_ID=110335010 NEXT_PUBLIC_SITE_URL=https://autoclan.pro npm run build
```

Заливка: новая версия распаковывается в `~/deploy/new`, затем папка сайта
подменяется переименованием, прошлая версия остаётся в `~/deploy/prev`:

```sh
cd out && tar -czf - . | ssh -i ~/.ssh/sous_deploy u3151637@31.31.197.37 \
  'rm -rf ~/deploy/new && mkdir -p ~/deploy/new && tar -xzf - -C ~/deploy/new &&
   rm -rf ~/deploy/prev && mv ~/www/autoclan.pro ~/deploy/prev &&
   mv ~/deploy/new ~/www/autoclan.pro'
```

Откат: `mv ~/www/autoclan.pro ~/deploy/new && mv ~/deploy/prev ~/www/autoclan.pro`.
Страница, которая была на autoclan.pro до лендинга, лежит в
`~/backup/autoclan.pro-20261213-1642.tar.gz`.

Отличие от платформы: там `output: "standalone"` и Docker, здесь
`output: "export"`, потому что у лендинга нет серверной логики.
