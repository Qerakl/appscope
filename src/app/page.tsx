import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue">
          {site.siteName}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          Шаблоны Google Таблиц, которые сразу можно вести
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">
          AppScope — витрина цифровых шаблонов и блог. Покупка и выдача личной
          копии проходят в Telegram: без корзины и регистрации на сайте.
        </p>
      </section>

      <section className="mt-12 rounded-2xl border border-ink/10 bg-card p-6 shadow-sheet sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-green">{product.name}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              {product.headline}
            </h2>
            <p className="mt-3 text-ink/75">{product.subheadline}</p>
            <p className="mt-5 text-3xl font-semibold tabular-nums">
              {product.priceRub}&nbsp;₽
              <span className="ml-2 text-base font-normal text-ink/60">
                {product.priceLabel}
              </span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="home_card" />
            <Link
              href="/budget/"
              className="inline-flex items-center justify-center px-2 py-2 text-base font-medium text-blue underline-offset-4 hover:underline"
            >
              Смотреть карточку
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Статьи</h2>
          <Link href="/blog/" className="text-sm font-medium text-blue hover:underline">
            Весь блог
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/blog/${article.slug}/`}
                className="block h-full rounded-xl border border-ink/10 bg-card/80 p-5 transition hover:border-green/30 hover:shadow-sheet"
              >
                <p className="text-xs uppercase tracking-wide text-ink/50">
                  {article.readingHint}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {article.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
