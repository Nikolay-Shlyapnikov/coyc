"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";

/**
 * Ссылка «наверх»: прокручивает страницу к самому началу (к нулю, а не к
 * якорю) и не оставляет `#top` в адресе. Без JS работает как обычный якорь.
 */
export function ScrollTopLink({ onClick, ...props }: ComponentPropsWithoutRef<"a">) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    history.replaceState(null, "", location.pathname + location.search);
  }

  return <a href="#top" {...props} onClick={handleClick} />;
}
