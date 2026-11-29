import Image from "next/image";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { site } from "@/config/site";
import { product } from "@/content/product";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Бюджет для пары в Google Таблицах — Бюджет по полочкам",
  description:
    "Шаблон Google Таблиц за 500 ₽: общие расходы пары, личный и семейный режимы. Оплата в Telegram — личная копия на вашу Google-почту.",
  path: "/budget/",
});

function formatRub(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n) + "\u00a0₽";
}

export default function BudgetPage() {
  const ex = product.example;
  const hero = product.shots[0];

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold text-green">{product.name}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {product.headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
            {product.subheadline}
          </p>
          <p className="mt-6 text-4xl font-semibold tabular-nums">
            {formatRub(product.priceRub)}
            <span className="ml-3 text-base font-normal text-ink/60">
              {product.priceLabel}
            </span>
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="budget_hero" className="w-full sm:w-auto" />
            <a
              href={site.demoUrl}
              className="inline-flex justify-center px-2 py-2 text-base font-medium text-blue underline-offset-4 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Посмотреть демо
            </a>
          </div>
          <p className="mt-4 text-sm text-ink/55">
            После оплаты укажете Google-почту — откроем доступ к личной копии.
          </p>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sheet">
          <Image
            src={hero.src}
            alt={hero.alt}
            width={960}
            height={720}
            priority
            className="h-auto w-full"
          />
          <figcaption className="border-t border-ink/5 px-4 py-3 text-sm text-ink/65">
            {hero.caption}
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-ink/10 bg-soft/30">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-semibold">Пример, который продаёт</h2>
          <p className="mt-3 max-w-3xl text-ink/75">
            Доходы {formatRub(ex.incomes[0])} и {formatRub(ex.incomes[1])}. Общие
            расходы {formatRub(ex.sharedExpenses)}. Пополам — по{" "}
            {formatRub(ex.halfEach)}. Пропорционально доходам —{" "}
            {formatRub(ex.proportional[0])} и {formatRub(ex.proportional[1])}.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-ink/10 bg-card p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-blue">
                Плановый взнос 50/50
              </h3>
              <p className="mt-3 text-ink/80">
                Каждый должен внести по {formatRub(ex.halfEach)}.
              </p>
              <p className="mt-4 text-sm text-ink/60">
                Это доля по правилу, ещё не факт оплат картой.
              </p>
            </div>
            <div className="rounded-xl border border-ink/10 bg-card p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-green">
                Взаиморасчёт по факту
              </h3>
              <p className="mt-3 text-ink/80">
                Оплатили {formatRub(ex.paidFact[0])} и {formatRub(ex.paidFact[1])} —
                первый переводит второму{" "}
                <strong className="text-ink">{formatRub(ex.transfer)}</strong>.
              </p>
              <p className="mt-4 text-sm text-ink/60">
                Таблица показывает разницу между планом и тем, кто реально платил.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">Что внутри</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {product.features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-xl border border-ink/10 bg-card/90 p-5"
            >
              <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-ink/75">{feature.body}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 font-display text-xl font-semibold">Скриншоты</h3>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {product.shots.map((shot) => (
            <li key={shot.src}>
              <a
                href={shot.src}
                className="group block overflow-hidden rounded-xl border border-ink/10 bg-card shadow-sm transition hover:shadow-sheet"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={800}
                  height={600}
                  className="h-auto w-full"
                />
                <p className="border-t border-ink/5 px-4 py-3 text-sm text-ink/70 group-hover:text-ink">
                  {shot.caption}
                </p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink/50">
          На кадрах вымышленные данные демо (Анна / Илья). Перед выкладкой замените
          SVG на WebP-скрины живой таблицы.
        </p>
      </section>

      <section id="kak-poluchit" className="border-y border-ink/10 bg-card/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-semibold">Как получить</h2>
          <p className="mt-3 max-w-3xl text-lg text-ink/80">
            Откройте бота → оплатите {product.priceRub}&nbsp;₽ → укажите Google-почту →
            получите доступ к личной копии.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.steps.map((step, index) => (
              <li
                key={step}
                className="rounded-xl border border-ink/10 bg-cream px-4 py-4"
              >
                <span className="text-sm font-semibold text-green">
                  {index + 1}.
                </span>
                <p className="mt-1 font-medium">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="budget_howto" />
            <a
              href={site.supportUrl}
              className="text-sm font-medium text-blue hover:underline"
              rel="noopener noreferrer"
            >
              {site.supportLabel}
            </a>
            <Link href="/privacy/" className="text-sm text-ink/60 hover:text-ink">
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">Вопросы</h2>
        <dl className="mt-6 space-y-4">
          {product.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-ink/10 bg-card px-5 py-4"
            >
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-2 text-ink/75">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 rounded-2xl bg-green px-6 py-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-display text-2xl font-semibold">{product.name}</p>
            <p className="mt-1 text-white/85">
              {formatRub(product.priceRub)} · {product.priceLabel}
            </p>
          </div>
          <BuyButton
            source="budget_footer"
            className="mt-4 bg-cream text-green hover:brightness-100 sm:mt-0"
          >
            Купить в Telegram
          </BuyButton>
        </div>
      </section>
    </div>
  );
}
