import Link from "next/link";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ink/10 bg-soft/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-ink/70 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-base font-semibold text-ink">{site.siteName}</p>
          <p className="mt-1 max-w-sm">
            Витрина цифровых шаблонов. Покупка и выдача личной копии — в Telegram.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/privacy/" className="hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green">
            Политика конфиденциальности
          </Link>
          <a
            href={site.supportUrl}
            className="hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
            rel="noopener noreferrer"
          >
            {site.supportLabel}
          </a>
          {site.termsUrl ? (
            <a
              href={site.termsUrl}
              className="hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              rel="noopener noreferrer"
            >
              Условия покупки
            </a>
          ) : (
            <Link href="/budget/#kak-poluchit" className="hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green">
              Как проходит покупка
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
