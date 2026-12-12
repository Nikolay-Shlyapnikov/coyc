/**
 * Все тексты лендинга. Компоненты берут строки только отсюда, как
 * `src/app/concept/lib/content.ts` на платформе.
 *
 * 11 блоков и их тексты — из технического задания, формулировки без изменений
 * (поправлены только тире и пробелы перед знаками). Подвал — с coyc.pro. Пути (`path`) — относительно
 * платформы (`env.platformUrl`).
 */

import { GOALS, type GoalId } from "./metrika";

export interface PlatformAction {
  label: string;
  /** Путь на платформе, например `/orders`. */
  path: string;
  goal: GoalId;
}

export interface TitledText {
  title: string;
  text: string;
}

// ============================================================================
// Шапка
// ============================================================================

export const headerContent = {
  /** Якоря в шапке на компьютере. */
  nav: [
    { label: "Консьерж", href: "#how" },
    { label: "Выгоды", href: "#perks" },
    { label: "Закупки", href: "#purchases" },
    { label: "Прямые заявки", href: "#direct" },
    { label: "Гарантии", href: "#why" },
  ],
  /** Якоря в бургер-меню на телефоне и планшете: по блокам страницы. */
  menu: [
    { label: "Консьерж-сервис", href: "#how" },
    { label: "Акции рядом с Вами", href: "#promo" },
    { label: "Выгода на выбор", href: "#bonus" },
    { label: "Бонусы за каждый заказ", href: "#points" },
    { label: "Коллективные закупки", href: "#purchases" },
    { label: "Прямые заявки", href: "#direct" },
    { label: "Прозрачная цена и гарантия", href: "#guarantee" },
    { label: "Верификация", href: "#verify" },
    { label: "Профессиональное сообщество", href: "#community" },
  ],
  cta: { label: "Подобрать исполнителя", path: "/orders", goal: GOALS.headerOrder },
} as const satisfies {
  nav: readonly { label: string; href: string }[];
  menu: readonly { label: string; href: string }[];
  cta: PlatformAction;
};

// ============================================================================
// Блок 1. Первый экран
// ============================================================================

export const heroContent = {
  brand: "«СОУС» — Национальная Экосистема автоуслуг",
  title: "Нужны услуги автомойки и детейлинга поблизости?",
  lead: "Один звонок или сообщение — и мы найдём лучшего исполнителя. Рядом с домом или работой. С понятной ценой. С гарантией. А если что-то пойдёт не так — разберёмся за Вас и в рамках закона.",
  action: {
    label: "Заказать услугу подбор исполнителя",
    path: "/orders",
    goal: GOALS.heroOrder,
  },
  slogan:
    "Первая в стране экосистема Автомойки и Детейлинга, где мы стоим между Вами и тем самым сервисом, куда лучше не заезжать",
} as const satisfies { action: PlatformAction; [key: string]: unknown };

// ============================================================================
// Блок 2. Консьерж-сервис
// ============================================================================

export const howContent = {
  badge: "Консьерж-сервис",
  title: "Заявка в любой форме — дальше наша работа.",
  points: [
    {
      icon: "userCheck",
      text: "Менеджер вручную подберёт и предложит Вам варианты исполнителей по локации, времени и цене.",
    },
    {
      icon: "list",
      text: "Вы выбираете из готовых вариантов — без звонков, уговоров и давления исполнителей.",
    },
  ],
  action: { label: "Поручить подбор консьержу", path: "/contacts", goal: GOALS.concierge },
} as const satisfies {
  points: readonly { icon: "userCheck" | "list"; text: string }[];
  action: PlatformAction;
  [key: string]: unknown;
};

// ============================================================================
// Блоки 3–5. Акции рядом, выгода на выбор, бонусы за каждый заказ
// ============================================================================

export interface PerkItem {
  /** Якорь для меню. */
  id: string;
  icon: "pin" | "gift" | "coins";
  /** Название блока из технического задания. */
  badge: string;
  title: string;
  paragraphs: readonly string[];
  action: PlatformAction;
}

export const perksContent = {
  items: [
    {
      icon: "pin",
      id: "promo",
      badge: "Акции рядом с Вами",
      title: "Скидки там, где Вы реально бываете.",
      paragraphs: [
        "Промо привязаны к Вашей геолокации — район дома или работы. Без поездок на другой конец города и скрытых расходов на дорогу.",
      ],
      action: { label: "Показать акции рядом", path: "/promos", goal: GOALS.promoNear },
    },
    {
      icon: "gift",
      id: "bonus",
      badge: "Выгода на выбор",
      title: "3–5 бонусов на выбор, а не «подарок» навязанный.",
      paragraphs: [
        "Сами выбираете акцию, получаете QR и применяете. Плюс кешбэк живыми деньгами до 3 000 ₽/мес через СБП.",
      ],
      action: { label: "Выбрать мой бонус", path: "/promos", goal: GOALS.bonusChoice },
    },
    {
      icon: "coins",
      id: "points",
      badge: "Бонусы за каждый заказ",
      title: "Копите баллы с каждого заказа — и платите ими.",
      paragraphs: [
        "За заказы через платформу начисляются накопительные баллы: оплачивайте ими автоуслуги, получайте скидку в рублях или берите автокосметику и расходники.",
        "Плюс кешбэк до 3 000 ₽/мес и автоматическое участие в розыгрыше «Мойка на 3 года» при регистрации.",
      ],
      action: { label: "Начать копить баллы", path: "/promos", goal: GOALS.points },
    },
  ],
  /** Иллюстрация-кошелёк: цифры условные. */
  wallet: {
    caption: "Ваш баланс",
    points: "1 840",
    pointsLabel: "баллов",
    cashback: { label: "Кешбэк за месяц", value: "1 250 ₽" },
    limit: { label: "Лимит кешбэка", value: "3 000 ₽" },
    nearby: [
      { icon: "pin", label: "Мойка у дома, 900 м", value: "−20%" },
      { icon: "pin", label: "Химчистка у работы, 1,3 км", value: "−15%" },
      { icon: "gift", label: "Бонус на выбор", value: "3 из 5" },
    ],
  },
} as const satisfies { items: readonly PerkItem[]; [key: string]: unknown };

// ============================================================================
// Блок 6. Коллективные закупки
// ============================================================================

export const purchasesContent = {
  badge: "Коллективные закупки",
  title: "Оптовые цены на расходники, которые предлагают сами производители и дистрибьюторы.",
  lead: "Автохимия и сопутствующие товары по оптовым ценам — объединяйтесь с другими клиентами.",
  action: { label: "Смотреть каталог закупок", path: "/suppliers", goal: GOALS.purchases },
  /** Иллюстрация: цены условные. */
  items: [
    { name: "Шампунь, 1 л", oldPrice: "890 ₽", price: "590 ₽" },
    { name: "Микрофибра, 10 шт.", oldPrice: "1 200 ₽", price: "780 ₽" },
    { name: "Очиститель салона", oldPrice: "640 ₽", price: "420 ₽" },
    { name: "Воск, 0,5 л", oldPrice: "1 100 ₽", price: "740 ₽" },
  ],
} as const satisfies { action: PlatformAction; [key: string]: unknown };

// ============================================================================
// Блок 7. Прямые заявки
// ============================================================================

export const directContent = {
  badge: "Прямые заявки",
  title: "Без посредников и агрегаторской комиссии.",
  text: "Публикуете запрос — верифицированные исполнители откликаются со своей ценой. Выбираете лучшее предложение.",
  action: { label: "Опубликовать заявку", path: "/orders", goal: GOALS.directRequest },
} as const satisfies TitledText & { badge: string; action: PlatformAction };

// ============================================================================
// Блоки 8–10. Цена и гарантия, верификация, сообщество
// ============================================================================

export interface TrustItem {
  /** Якорь для меню. */
  id: string;
  icon: "receipt" | "shield" | "users";
  badge: string;
  title: string;
  text: string;
  /** У блоков 8 и 10 кнопки нет. */
  action?: PlatformAction;
}

export const whyContent = {
  items: [
    {
      icon: "receipt",
      id: "guarantee",
      badge: "Прозрачная цена и гарантия",
      title: "Чек совпадает с калькуляцией.",
      text: "Цена фиксируется до начала работ. Спорные ситуации — через гарантийный регламент и журнал аудита.",
    },
    {
      icon: "shield",
      id: "verify",
      badge: "Верификация",
      title: "Вы приходите к проверенным, а не к «красивым в соцсетях».",
      text: "Проверка по реестрам ФНС и профильным документам, по «Чёрным спискам» Организации, сертификация мастеров. Метки проверки — в профиле.",
      action: { label: "Проверить исполнителя", path: "/blacklist", goal: GOALS.verify },
    },
    {
      icon: "users",
      id: "community",
      badge: "Профессиональное сообщество и общественная организация",
      title: "Мы не просто платформа — мы Профессиональное Сообщество, которое не бросает своих.",
      text: "Помогаем через переговоры, посредничество и в рамках закона. Берём юридические моменты на себя, когда Вам некогда или Вас не слушают.",
    },
  ],
} as const satisfies { items: readonly TrustItem[] };

// ============================================================================
// Блок 11. Итог
// ============================================================================

export const closingContent = {
  ticks: [
    { icon: "shield", label: "Снижение риска." },
    { icon: "receipt", label: "Контроль чека." },
    { icon: "clock", label: "Экономия времени и денег." },
    { icon: "scale", label: "Защита в спорах." },
  ],
  title: "«СОУС» — Экосистема, которая соблюдает правила и не бросает тех, кто ей доверяет.",
  action: { label: "Получить подбор и защиту", path: "/register", goal: GOALS.finalRegister },
} as const satisfies { action: PlatformAction; [key: string]: unknown };

// ============================================================================
// Нижняя панель на телефоне
// ============================================================================

export const mobileBarContent = {
  primary: { label: "Подобрать исполнителя", path: "/orders", goal: GOALS.mobileOrder },
  contact: { label: "Написать консьержу", path: "/contacts", goal: GOALS.mobileContact },
} as const satisfies { primary: PlatformAction; contact: PlatformAction };

// ============================================================================
// Подвал (данные с coyc.pro)
// ============================================================================

export const footerContent = {
  about:
    "ИП Рогоцкая Ирина Олеговна. Профессиональная платформа для индустрии автомоек, детейлинга и автосервисов в единой цифровой среде.",
  social: {
    phone: { href: "tel:+79995212251", label: "Позвонить" },
    telegram: { href: "https://t.me/MasterSous", label: "Telegram" },
    vk: { href: "https://m.vk.com/myautoclan", label: "ВКонтакте" },
    max: {
      href: "https://max.ru/join/vSvBwBP3415mtjNlG7oCOBA2igH9IxzmaiD2mu2Xs3s",
      label: "MAX",
    },
  },
  platformTitle: "Платформа",
  platformLinks: [
    { label: "Лента и Дайджест", path: "/feed" },
    { label: "Вакансии и Резюме", path: "/vacancies" },
    { label: "Подработки", path: "/gigs" },
    { label: "Заказы клиентов", path: "/orders" },
    { label: "Сообщество", path: "/chats" },
    { label: "Кешбеки и Акции", path: "/promos" },
    { label: "Учебный центр", path: "/training" },
    { label: "Поставщики и Партнёры", path: "/suppliers" },
  ],
  contactsTitle: "Контактная информация",
  phone: { href: "tel:+79995212251", label: "+7 (999) 521-22-51", note: "поддержка резидентов" },
  email: "myAutoClan@yandex.ru",
  legal: {
    name: "ИП Рогоцкая Ирина Олеговна",
    inn: "780707795104",
    ogrnip: "326784700020015",
  },
  copyright: "© 2026 СОУС — coyc.pro. Все права защищены.",
  docs: [
    { label: "Пользовательское соглашение", path: "/terms" },
    { label: "Политика обработки персональных данных", path: "/privacy" },
    { label: "Контакты", path: "/contacts" },
  ],
} as const;
