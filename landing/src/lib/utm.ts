/**
 * Перенос рекламных меток с лендинга на платформу.
 *
 * Пользователь приходит из РСЯ с `?utm_source=…&yclid=…`. Чтобы платформа
 * знала источник регистрации, эти параметры дописываются ко всем ссылкам
 * на coyc.pro. Остальные параметры адреса не переносим.
 */

const TRACKING_PARAM = /^(utm_[a-z]+|yclid|ysclid)$/i;

/** Достаёт рекламные метки из строки запроса (`location.search`). */
export function pickTrackingParams(search: string): URLSearchParams {
  const picked = new URLSearchParams();
  new URLSearchParams(search).forEach((value, key) => {
    if (TRACKING_PARAM.test(key)) picked.set(key, value);
  });
  return picked;
}

/** Возвращает `url` с добавленными метками; уже заданные в `url` не перетирает. */
export function withTrackingParams(url: string, search: string): string {
  const params = pickTrackingParams(search);
  if ([...params.keys()].length === 0) return url;

  const target = new URL(url);
  params.forEach((value, key) => {
    if (!target.searchParams.has(key)) target.searchParams.set(key, value);
  });
  return target.toString();
}
