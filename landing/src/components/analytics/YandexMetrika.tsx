import Script from "next/script";

import { env } from "@/lib/env";

/**
 * Яндекс Метрика. Код инициализации тот же, что в
 * `src/components/DeferredAnalytics.tsx` платформы (tag_ww.js, webvisor,
 * clickmap, trackLinks, accurateTrackBounce).
 *
 * Отличие: на платформе загрузка отложена до первого действия или 5 секунд.
 * Для рекламного лендинга это неприемлемо: посетители из РСЯ, ушедшие
 * быстрее, не попали бы в визиты, и расход нельзя было бы сверить с
 * кликами. Поэтому здесь `afterInteractive`, сразу после гидрации.
 */
export function YandexMetrika() {
  const id = env.yandexMetrikaId;
  if (id === null) return null;

  const script = `
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) { return; }
      }
      k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document, 'script', 'https://mc.webvisor.org/metrika/tag_ww.js?id=${id}', 'ym');

    ym(${id}, 'init', {
      ssr: true,
      webvisor: true,
      clickmap: true,
      referrer: document.referrer,
      url: location.href,
      accurateTrackBounce: true,
      trackLinks: true
    });
  `;

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {script}
      </Script>
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- Yandex.Metrika noscript tracking pixel */}
          <img
            src={`https://mc.yandex.ru/watch/${id}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
