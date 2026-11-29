import Image from "next/image";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { SheetFrame } from "@/components/SheetFrame";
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
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="animate-rise">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
            {product.name}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.7rem]">
            {product.headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            {product.subheadline}
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
            <p className="font-display text-4xl font-semibold tabular-nums text-ink">
              {formatRub(product.priceRub)}
            </p>
            <p className="pb-1 text-sm font-medium text-muted">{product.priceLabel}</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="budget_hero" className="w-full sm:w-auto" />
            <a
              href={site.demoUrl}
              className="inline-flex justify-center rounded-xl px-2 py-3 text-base font-semibold text-teal hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Посмотреть демо
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            После оплаты укажете Google-почту — откроем доступ к личной копии.
          </p>
        </div>

        <div className="animate-rise-delay order-first lg:order-none">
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
      </section>

      <section className="border-y border-line bg-surface/80">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Пример, который продаёт
          </h2>
          <p className="mt-3 max-w-3xl text-muted">
            Доходы {formatRub(ex.incomes[0])} и {formatRub(ex.incomes[1])}. Общие
            расходы {formatRub(ex.sharedExpenses)}. Пополам — по{" "}
            {formatRub(ex.halfEach)}. Пропорционально доходам —{" "}
            {formatRub(ex.proportional[0])} и {formatRub(ex.proportional[1])}.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Плановый взнос 50/50
              </p>
              <p className="mt-3 text-lg text-ink">
                Каждый должен внести по{" "}
                <span className="font-display font-semibold">{formatRub(ex.halfEach)}</span>.
              </p>
              <p className="mt-3 text-sm text-muted">
                Это доля по правилу, ещё не факт оплат картой.
              </p>
            </div>
            <div className="rounded-2xl border border-teal/25 bg-teal text-white p-6 shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                Взаиморасчёт по факту
              </p>
              <p className="mt-3 text-lg">
                Оплатили {formatRub(ex.paidFact[0])} и {formatRub(ex.paidFact[1])} —
                первый переводит второму{" "}
                <span className="font-display font-semibold">{formatRub(ex.transfer)}</span>.
              </p>
              <p className="mt-3 text-sm text-white/75">
                Таблица показывает разницу между планом и тем, кто реально платил.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Что внутри</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {product.features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-2xl border border-line bg-surface p-6 transition hover:shadow-lift"
            >
              <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{feature.body}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-display text-xl font-semibold sm:text-2xl">Скриншоты</h3>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {product.shots.map((shot) => (
            <li key={shot.src}>
              <a
                href={shot.src}
                className="group block transition hover:-translate-y-0.5"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SheetFrame caption={shot.caption} className="transition group-hover:shadow-frame">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={800}
                    height={600}
                    className="h-auto w-full"
                  />
                </SheetFrame>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">
          На кадрах вымышленные данные демо (Анна / Илья). Перед выкладкой замените
          SVG на WebP-скрины живой таблицы.
        </p>
      </section>

      <section id="kak-poluchit" className="border-y border-line bg-night text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Как получить</h2>
          <p className="mt-3 max-w-3xl text-lg text-white/75">
            Откройте бота → оплатите {product.priceRub}&nbsp;₽ → укажите Google-почту →
            получите доступ к личной копии.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.steps.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5"
              >
                <span className="font-display text-sm font-semibold text-teal">
                  0{index + 1}
                </span>
                <p className="mt-2 font-medium leading-snug">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="budget_howto" variant="inverse" />
            <a
              href={site.supportUrl}
              className="text-sm font-medium text-white/75 hover:text-white"
              rel="noopener noreferrer"
            >
              {site.supportLabel}
            </a>
            <Link href="/privacy/" className="text-sm text-white/55 hover:text-white">
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Вопросы</h2>
        <dl className="mt-8 space-y-3">
          {product.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-line bg-surface px-5 py-4"
            >
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 overflow-hidden rounded-3xl bg-teal px-6 py-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
          <div>
            <p className="font-display text-2xl font-semibold">{product.name}</p>
            <p className="mt-1 text-white/80">
              {formatRub(product.priceRub)} · {product.priceLabel}
            </p>
          </div>
          <BuyButton source="budget_footer" variant="inverse" className="mt-4 sm:mt-0">
            Купить в Telegram
          </BuyButton>
        </div>
      </section>
    </div>
  );
}
