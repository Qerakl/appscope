import Image from "next/image";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { PriceTag } from "@/components/PriceTag";
import { SheetFrame } from "@/components/SheetFrame";
import { SplitDemo } from "@/components/SplitDemo";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { TrustStrip } from "@/components/TrustStrip";
import { site } from "@/config/site";
import { product } from "@/content/product";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Как делить общие расходы при разных доходах — Бюджет по полочкам",
  description:
    "Google Таблица для пары за 499 ₽ (вместо 1 500 ₽): доли 24 000 и 36 000 ₽, перевод 4 000 ₽ после оплат. Личная копия на вашу почту через Telegram.",
  path: "/budget/",
});

function formatRub(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n) + "\u00a0₽";
}

export default function BudgetPage() {
  const ex = product.example;
  const hero = product.shots[0];

  return (
    <div className="pb-24 md:pb-0">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="animate-rise">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
            {product.name} · {product.headline}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.55rem]">
            {product.heroQuestion}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            {product.subheadline}
          </p>

          <div className="mt-7 grid max-w-lg grid-cols-2 gap-3">
            <div className="rounded-2xl border border-line bg-surface px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Взнос при доходах 40/60
              </p>
              <p className="mt-2 font-display text-3xl font-semibold tabular-nums sm:text-4xl">
                {formatRub(ex.proportional[0])}
              </p>
              <p className="mt-1 text-sm text-muted">и {formatRub(ex.proportional[1])}</p>
            </div>
            <div className="rounded-2xl bg-ink px-4 py-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/55">
                После оплат
              </p>
              <p className="mt-2 font-display text-3xl font-semibold tabular-nums sm:text-4xl">
                {formatRub(ex.transfer)}
              </p>
              <p className="mt-1 text-sm text-white/70">один переводит другому</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
            <PriceTag size="lg" />
            <p className="pb-1 text-sm font-medium text-muted">
              {product.priceLabel} · без подписки
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="seo_budget_hero" className="w-full sm:w-auto" />
            <a
              href={site.demoUrl}
              className="inline-flex justify-center rounded-xl px-2 py-3 text-base font-semibold underline-offset-4 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              Открыть демо таблицы
            </a>
          </div>
          <p className="mt-3 text-sm text-muted">
            Дальше в боте: оплата → Google-почта → доступ к личной копии.{" "}
            {product.budgetCurrencyNote}
          </p>
          <div className="mt-5">
            <TrustStrip />
          </div>
        </div>

        <div className="animate-rise-delay space-y-4">
          <SplitDemo />
          <SheetFrame caption={hero.caption} className="hidden lg:block">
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

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Когда деньги вдвоём превращаются в спор
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Бесплатные таблицы часто останавливаются на «записали расход». Наше отличие —
            доли и готовый взаиморасчёт после того, как оба уже заплатили.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {product.pains.map((pain) => (
              <li
                key={pain}
                className="rounded-2xl border border-line bg-paper px-5 py-4 font-display text-lg font-medium"
              >
                {pain}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            Подробный разбор на пальцах — в статье{" "}
            <Link
              href="/blog/kak-delit-obshchie-rashody-raznye-zp/"
              className="font-semibold underline underline-offset-4"
            >
              «Как делить общие расходы, если у вас разные зарплаты»
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          Зачем платить, если есть бесплатные таблицы
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {product.whyPaid.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-display text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-surface/80">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Тот же пример в таблице
          </h2>
          <p className="mt-3 max-w-3xl text-muted">
            Доходы {formatRub(ex.incomes[0])} и {formatRub(ex.incomes[1])}. Общие{" "}
            {formatRub(ex.sharedExpenses)}. Переключатель выше меняет только плановые взносы;
            перевод после факта оплат — отдельная строка.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="grid border-b border-line text-sm font-semibold sm:grid-cols-4">
              <div className="bg-mist/70 px-4 py-3">Сценарий</div>
              <div className="bg-mist/70 px-4 py-3">Анна</div>
              <div className="bg-mist/70 px-4 py-3">Илья</div>
              <div className="bg-mist/70 px-4 py-3">Итог</div>
            </div>
            <div className="grid text-sm sm:grid-cols-4">
              <div className="border-b border-line px-4 py-3 text-muted">План 50/50</div>
              <div className="border-b border-line px-4 py-3 tabular-nums">{formatRub(ex.halfEach)}</div>
              <div className="border-b border-line px-4 py-3 tabular-nums">{formatRub(ex.halfEach)}</div>
              <div className="border-b border-line px-4 py-3">равные взносы</div>
            </div>
            <div className="grid text-sm sm:grid-cols-4">
              <div className="border-b border-line px-4 py-3 text-muted">План по доходам</div>
              <div className="border-b border-line px-4 py-3 tabular-nums">{formatRub(ex.proportional[0])}</div>
              <div className="border-b border-line px-4 py-3 tabular-nums">{formatRub(ex.proportional[1])}</div>
              <div className="border-b border-line px-4 py-3">40% / 60%</div>
            </div>
            <div className="grid bg-ink text-sm text-white sm:grid-cols-4">
              <div className="px-4 py-4">Факт оплат → расчёт</div>
              <div className="px-4 py-4 tabular-nums">{formatRub(ex.paidFact[0])}</div>
              <div className="px-4 py-4 tabular-nums">{formatRub(ex.paidFact[1])}</div>
              <div className="px-4 py-4 font-display font-semibold">
                перевод {formatRub(ex.transfer)}
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">
              Хотите такой расчёт на своих цифрах? Таблица посчитает его каждый месяц.
            </p>
            <BuyButton source="seo_budget_example" className="shrink-0" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          Три способа делить общие расходы
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {product.splits.map((split) => (
            <li key={split.title} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-display text-xl font-semibold">{split.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{split.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Что внутри</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li key={feature.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{feature.body}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 font-display text-xl font-semibold">В одной покупке</h3>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {product.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Кому подойдёт</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {product.audience.map((item) => (
            <li key={item} className="rounded-2xl border border-line bg-surface px-5 py-4">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Скриншоты</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {product.shots.map((shot) => (
              <li key={shot.src}>
                <a href={shot.src} className="block" target="_blank" rel="noopener noreferrer">
                  <SheetFrame caption={shot.caption}>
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
        </div>
      </section>

      <section id="kak-poluchit" className="border-b border-line bg-night text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Как получить</h2>
          <p className="mt-3 max-w-3xl text-lg text-white/75">
            Откройте бота → оплатите{" "}
            <span className="text-white/45 line-through">{product.priceOldRub}&nbsp;₽</span>{" "}
            {product.priceRub}&nbsp;₽ → укажите Google-почту →
            получите доступ к личной копии.
          </p>
          <div className="mt-5">
            <TrustStrip tone="dark" />
          </div>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.afterPurchase.map((item) => (
              <li
                key={item.time}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5"
              >
                <span className="font-display text-sm font-semibold text-white/55">
                  {item.time}
                </span>
                <p className="mt-2 font-medium leading-snug">{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-display text-lg font-semibold">У нас</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li>Личная копия только на вашу почту</li>
                <li>Общей «магазинной» ссылки нет</li>
                <li>Данные остаются в вашем Google</li>
                <li>{product.budgetCurrencyNote}</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-display text-lg font-semibold">Частый слабый вариант</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                <li>Одна /copy на всех покупателей</li>
                <li>Ссылку легко переслать бесплатно</li>
                <li>Или банк-приложения с логинами</li>
                <li>Или подписка вместо разовой оплаты</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BuyButton source="seo_budget_howto" variant="inverse" />
            <a
              href={site.supportUrl}
              className="text-sm font-medium text-white/75 hover:text-white"
              rel="noopener noreferrer"
            >
              {site.supportLabel}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Вопросы</h2>
        <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-surface">
          {product.faqs.map((faq) => (
            <div key={faq.question} className="px-5 py-4">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 overflow-hidden rounded-3xl bg-ink px-6 py-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
          <div>
            <p className="font-display text-2xl font-semibold">{product.name}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-2 text-white/80">
              <PriceTag size="sm" tone="dark" />
              <span>· без подписки · личная копия</span>
            </p>
          </div>
          <BuyButton source="seo_budget_footer" variant="inverse" className="mt-4 sm:mt-0" />
        </div>
      </section>

      <StickyBuyBar />
    </div>
  );
}
