"use client";

import { useState } from "react";

type Mode = "half" | "income";

const DATA = {
  incomes: [80_000, 120_000] as const,
  shared: 60_000,
  half: [30_000, 30_000] as const,
  income: [24_000, 36_000] as const,
  paid: [20_000, 40_000] as const,
  transfer: 4_000,
};

function rub(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n) + "\u00a0₽";
}

export function SplitDemo() {
  const [mode, setMode] = useState<Mode>("income");
  const shares = mode === "half" ? DATA.half : DATA.income;

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-lift sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Попробуйте расчёт
        </p>
        <div
          className="inline-flex rounded-xl border border-line bg-paper p-1"
          role="group"
          aria-label="Способ деления"
        >
          {(
            [
              { id: "half", label: "Пополам" },
              { id: "income", label: "По доходам" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                mode === item.id
                  ? "bg-ink text-white"
                  : "text-muted hover:text-ink"
              }`}
              aria-pressed={mode === item.id}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted">
        Доходы {rub(DATA.incomes[0])} и {rub(DATA.incomes[1])}. Общие расходы{" "}
        {rub(DATA.shared)}.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-paper px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Взнос Анны
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tabular-nums tracking-tight">
            {rub(shares[0])}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-paper px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Взнос Ильи
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tabular-nums tracking-tight">
            {rub(shares[1])}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-ink px-4 py-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/55">
          После оплат {rub(DATA.paid[0])} и {rub(DATA.paid[1])}
        </p>
        <p className="mt-2 font-display text-xl font-semibold sm:text-2xl">
          Один партнёр переводит другому {rub(DATA.transfer)}
        </p>
        <p className="mt-2 text-sm text-white/70">
          Плановый взнос и факт оплат картой — разные вещи. Таблица считает обе.
        </p>
      </div>
    </div>
  );
}
