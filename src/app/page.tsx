import Image from "next/image";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { SheetFrame } from "@/components/SheetFrame";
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
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="animate-rise">
            <p className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {site.siteName}
              <span className="text-teal">.</span>
            </p>
            <h1 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Шаблоны Google Таблиц, которые ведут сами
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Готовый бюджет для пары, личного учёта и семьи. Покупка в Telegram —
              личная копия на вашу Google-почту.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BuyButton source="home_hero" />
              <Link
                href="/budget/"
                className="inline-flex items-center justify-center rounded-xl border border-line bg-surface/70 px-5 py-3.5 text-base font-semibold text-ink transition hover:border-ink/25"
              >
                Смотреть шаблон
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              {product.priceRub}&nbsp;₽ · {product.priceLabel}
            </p>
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

      <section className="border-y border-line bg-surface/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
                Первый продукт
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                {product.name}
              </h2>
            </div>
            <p className="max-w-md text-muted">{product.subheadline}</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Пара", v: "кто кому должен после общих трат" },
              { k: "Личный", v: "план, факт и категории месяца" },
              { k: "Семья", v: "год, сезоны и крупные платежи" },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-line bg-paper/80 p-5"
              >
                <p className="font-display text-lg font-semibold">{item.k}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.v}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="font-display text-3xl font-semibold tabular-nums">
              {product.priceRub}&nbsp;₽
            </p>
            <BuyButton source="home_product" />
            <Link href="/budget/" className="font-medium text-teal hover:underline">
              Полная карточка →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Из блога</h2>
          <Link href="/blog/" className="text-sm font-semibold text-teal hover:underline">
            Все статьи
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {articles.map((article, index) => (
            <li
              key={article.slug}
              className={index === 0 ? "animate-rise" : index === 1 ? "animate-rise-delay" : "animate-rise-late"}
            >
              <Link
                href={`/blog/${article.slug}/`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {article.readingHint}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:text-teal-deep">
                  {article.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {article.description}
                </p>
                <span className="mt-4 text-sm font-semibold text-teal">Читать</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
