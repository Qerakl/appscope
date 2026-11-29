import Image from "next/image";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { SheetFrame } from "@/components/SheetFrame";
import { TrustStrip } from "@/components/TrustStrip";
import { site } from "@/config/site";
import { product } from "@/content/product";
import { getAllArticles } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${site.siteName} — шаблоны Google Таблиц`,
  description:
    "Витрина готовых шаблонов. «Бюджет по полочкам» — учёт для пары, личного и семейного бюджета в Google Таблицах за 500 ₽.",
  path: "/",
});

export default function HomePage() {
  const articles = getAllArticles().slice(0, 3);
  const hero = product.shots[0];

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="animate-rise">
            <p className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {site.siteName}
              <span className="text-muted">.</span>
            </p>
            <h1 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Бюджет пары в Google Таблицах — без споров «кто кому должен»
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Готовый шаблон: общие траты, честный взнос, личный и семейный режимы.
              Покупка в Telegram — личная копия на вашу Google-почту.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BuyButton source="home_hero" />
              <Link
                href="/budget/"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-surface px-5 py-3.5 text-base font-semibold text-ink transition hover:border-ink/30"
              >
                Смотреть шаблон
              </Link>
            </div>
            <div className="mt-6">
              <TrustStrip />
            </div>
          </div>

          <div className="animate-rise-delay lg:animate-floaty">
            <SheetFrame caption={hero.caption}>
              <Image
                src={hero.src}
                alt={hero.alt}
                width={960}
                height={720}
                priority
                className="h-auto w-full"
              />
            </SheetFrame>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                {product.name}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                Один файл вместо переписок и калькулятора
              </h2>
              <p className="mt-3 text-muted">{product.subheadline}</p>
            </div>
            <p className="font-display text-4xl font-semibold tabular-nums">
              {product.priceRub}&nbsp;₽
              <span className="ml-2 text-base font-sans font-medium text-muted">
                {product.priceLabel}
              </span>
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {product.splits.map((split) => (
              <div key={split.title} className="rounded-2xl border border-line bg-paper p-5">
                <p className="font-display text-lg font-semibold">{split.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{split.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <BuyButton source="home_product" />
            <Link
              href="/budget/"
              className="inline-flex items-center rounded-xl px-3 py-3 text-sm font-semibold underline-offset-4 hover:underline"
            >
              Полная карточка и пример на цифрах →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Почему не «общая /copy»</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-semibold">AppScope</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>После оплаты — доступ только на вашу Google-почту</li>
              <li>Переслать «магазин» другу бесплатно нельзя</li>
              <li>Цена на уровне сильных RU-шаблонов: {product.priceRub}&nbsp;₽</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-dashed border-line bg-paper p-6">
            <h3 className="font-display text-lg font-semibold">Частый формат рынка</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Одна ссылка «создать копию» на всех</li>
              <li>Или банк-приложения с логинами и подпиской</li>
              <li>Или только личный бюджет без расчёта пары</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/80">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Из блога</h2>
            <Link href="/blog/" className="text-sm font-semibold underline-offset-4 hover:underline">
              Все статьи
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/blog/${article.slug}/`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {article.readingHint}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {article.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold">Читать</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
