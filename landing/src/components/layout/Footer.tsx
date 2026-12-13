import { Phone, Send } from "lucide-react";
import Image from "next/image";

import logo from "@/assets/logo.png";
import { PlatformLink } from "@/components/PlatformLink";
import { TrackedLink } from "@/components/TrackedLink";
import { footerContent } from "@/lib/content";
import { GOALS } from "@/lib/metrika";

import { ScrollTopLink } from "./ScrollTopLink";

const socialClass =
  "grid size-11 place-items-center rounded-[var(--radius-control)] bg-surface-muted text-sm font-bold text-subtle transition-colors hover:bg-surface-hover hover:text-foreground";

const linkClass = "block py-1 text-subtle transition-colors hover:text-foreground";

/** Подвал: клиентские ссылки, контакты и реквизиты. Звонок и мессенджеры отправляют цели Метрики. */
export function Footer() {
  const f = footerContent;

  return (
    <footer className="border-t border-border pt-14 pb-28 text-[15px] text-muted lg:pb-10">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <ScrollTopLink className="flex items-center gap-2.5 font-display text-[19px] font-bold text-foreground">
              <Image src={logo} alt="" width={32} height={32} />
              СОУС
            </ScrollTopLink>
            <p className="mt-4 max-w-[360px]">{f.about}</p>
            <div className="mt-5 flex gap-2">
              <TrackedLink
                goal={GOALS.phoneClick}
                href={f.social.phone.href}
                aria-label={f.social.phone.label}
                className={socialClass}
              >
                <Phone size={20} aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                goal={GOALS.messengerClick}
                href={f.social.telegram.href}
                rel="noopener"
                aria-label={f.social.telegram.label}
                className={socialClass}
              >
                <Send size={20} aria-hidden="true" />
              </TrackedLink>
              <TrackedLink
                goal={GOALS.messengerClick}
                href={f.social.vk.href}
                rel="noopener"
                aria-label={f.social.vk.label}
                className={socialClass}
              >
                VK
              </TrackedLink>
              <TrackedLink
                goal={GOALS.messengerClick}
                href={f.social.max.href}
                rel="noopener"
                aria-label={f.social.max.label}
                className={socialClass}
              >
                MAX
              </TrackedLink>
            </div>
          </div>

          <div>
            <h2 className="mb-3 font-sans text-[15px] leading-normal font-semibold tracking-normal text-foreground">
              {f.platformTitle}
            </h2>
            {f.platformLinks.map((link) => (
              <PlatformLink key={link.path} path={link.path} className={linkClass}>
                {link.label}
              </PlatformLink>
            ))}
          </div>

          <div>
            <h2 className="mb-3 font-sans text-[15px] leading-normal font-semibold tracking-normal text-foreground">
              {f.contactsTitle}
            </h2>
            <TrackedLink
              goal={GOALS.phoneClick}
              href={f.phone.href}
              className={linkClass + " tabular-nums"}
            >
              {f.phone.label}
            </TrackedLink>
            <p className="text-sm">{f.phone.note}</p>
            <a href={`mailto:${f.email}`} className={linkClass + " mt-2"}>
              {f.email}
            </a>
            <p className="mt-4 text-sm">
              {f.legal.name}
              <br />
              ИНН: <span className="tabular-nums">{f.legal.inn}</span>
              <br />
              ОГРНИП: <span className="tabular-nums">{f.legal.ogrnip}</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-sm">
          <span>{f.copyright}</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            {f.docs.map((doc) => (
              <PlatformLink
                key={doc.path}
                path={doc.path}
                className="transition-colors hover:text-foreground"
              >
                {doc.label}
              </PlatformLink>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
