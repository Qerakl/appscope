import Image from "next/image";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { PriceTag } from "@/components/PriceTag";
import { SheetFrame } from "@/components/SheetFrame";
import { TrustStrip } from "@/components/TrustStrip";
import { site } from "@/config/site";
import { product } from "@/content/product";
import { getAllArticles } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${site.siteName} — шаблоны Google Таблиц`,
  description:
    "Как делить общие расходы при разных доходах. «Бюджет по полочкам» — 499 ₽ вместо 1 500 ₽, личная копия в Google Таблицах через Telegram.",
  path: "/",
});

function formatRub(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n) + "\u00a0₽";
}

export default function HomePage() {
  const articles = getAllArticles().slice(0, 3);
  const hero = product.shots[0];
  const ex = product.example;

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="animate-rise">
            <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {site.siteName}
              <span className="text-muted">.</span>
            </p>
            <h1 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
              {product.heroQuestion}
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              {product.name}: доли по доходам и перевод после оплат. Разово{" "}
              <span className="whitespace-nowrap">
                <span className="text-muted/80 line-through">{formatRub(product.priceOldRub)}</span>
                {" "}
                <span className="font-semibold text-ink">{formatRub(product.priceRub)}</span>
              </span>
              {" "}· личная копия на Google-почту.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-2xl border border-line bg-surface px-4 py-3">
                <p className="text-xs font-semibold uppercase text-muted">Взносы</p>
                <p className="font-display text-2xl font-semibold tabular-nums">
                  {formatRub(ex.proportional[0])}
                  <span className="mx-1 text-muted">/</span>
                  {formatRub(ex.proportional[1])}
                </p>
              </div>
              <div className="rounded-2xl bg-ink px-4 py-3 text-white">
                <p className="text-xs font-semibold uppercase text-white/55">Перевод</p>
                <p className="font-display text-2xl font-semibold tabular-nums">
                  {formatRub(ex.transfer)}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BuyButton source="seo_home_hero" />
              <Link
                href="/budget/"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-surface px-5 py-3.5 text-base font-semibold"
              >
                Попробовать расчёт на странице
              </Link>
            </div>
            <p className="mt-3 text-sm text-muted">
              В боте: оплата → почта → личная копия. {product.budgetCurrencyNote}
            </p>
            <div className="mt-5">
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

      <section className="border-t border-line bg-ink text-white">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          {product.outcomes.map((item) => (
            <li key={item.value}>
              <p className="font-display text-3xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/70">{item.label}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                {product.headline}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                Отличие не в «ещё одном трекере», а во взаиморасчёте пары
              </h2>
              <p className="mt-3 text-muted">{product.subheadline}</p>
            </div>
            <PriceTag size="lg" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <BuyButton source="seo_home_product" />
            <Link href="/budget/" className="inline-flex items-center px-3 py-3 text-sm font-semibold underline-offset-4 hover:underline">
              Карточка с переключателем Пополам / По доходам →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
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
                  className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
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
