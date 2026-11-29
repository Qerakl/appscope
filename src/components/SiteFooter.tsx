import Link from "next/link";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-night text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-lg font-semibold">
            {site.siteName}
            <span className="text-muted">.</span>
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">
            Витрина цифровых шаблонов Google Таблиц. Покупка и личная копия — в
            Telegram, без регистрации на сайте.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-white/75">
          <Link href="/budget/" className="hover:text-white">
            Шаблон «Бюджет по полочкам»
          </Link>
          <Link href="/blog/" className="hover:text-white">
            Блог
          </Link>
          <Link href="/privacy/" className="hover:text-white">
            Политика конфиденциальности
          </Link>
          <a href={site.supportUrl} className="hover:text-white" rel="noopener noreferrer">
            {site.supportLabel}
          </a>
          <Link href="/budget/#kak-poluchit" className="hover:text-white">
            Как проходит покупка
          </Link>
        </div>
      </div>
    </footer>
  );
}
