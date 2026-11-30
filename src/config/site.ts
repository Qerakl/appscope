import { z } from "zod";

/**
 * Только публичные параметры витрины.
 * Секреты бота, оплаты и ссылки платной выдачи сюда не класть.
 */
const publicConfigSchema = z.object({
  siteName: z.string().min(1),
  domain: z.string().url(),
  locale: z.literal("ru"),
  productName: z.string().min(1),
  productSlug: z.string().min(1),
  priceRub: z.number().int().positive(),
  /** Зачёркнутая «старая» цена на витрине (якорь сравнения). */
  priceOldRub: z.number().int().positive(),
  priceLabel: z.string().min(1),
  telegramBotUrl: z.string().url(),
  demoUrl: z.string().url(),
  supportUrl: z.string().url(),
  supportLabel: z.string().min(1),
  termsUrl: z.string().url().optional(),
  ogImagePath: z.string().min(1),
});

export type PublicSiteConfig = z.infer<typeof publicConfigSchema>;

const rawConfig = {
  siteName: "AppScope",
  domain: "https://appscope.ru",
  locale: "ru" as const,
  productName: "Бюджет по полочкам",
  productSlug: "budget",
  priceRub: 499,
  priceOldRub: 1500,
  priceLabel: "Разовая оплата",
  // TODO перед выкладкой: реальный бот
  telegramBotUrl: "https://t.me/tableprime_bot",
  // TODO перед выкладкой: публичное демо (только просмотр)
  demoUrl:
    "https://docs.google.com/spreadsheets/d/REPLACE_DEMO_ID/edit?usp=sharing",
  supportUrl: "https://t.me/appscope_support",
  supportLabel: "Написать в поддержку",
  termsUrl: undefined as string | undefined,
  ogImagePath: "/og/budget.svg",
};

export const site = publicConfigSchema.parse(rawConfig);

export function absoluteUrl(path = "/"): string {
  const base = site.domain.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Источник для аналитики в боте (как у конкурентов: YouTube / SEO / TG).
 * Формат start: src_<channel>_<place>, например src_seo_budget_hero
 */
export function buyUrl(source: string): string {
  const clean = source.replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 48);
  const url = new URL(site.telegramBotUrl);
  url.searchParams.set("start", `src_${clean}`);
  return url.toString();
}

/** Явные заглушки, которые нельзя выкладывать «как есть». */
export function releaseBlockers(): string[] {
  const blockers: string[] = [];
  if (site.telegramBotUrl.includes("appscope_budget_bot")) {
    blockers.push("Заменить telegramBotUrl на реального бота");
  }
  if (site.demoUrl.includes("REPLACE_DEMO_ID")) {
    blockers.push("Подставить URL публичного демо Google Таблиц");
  }
  if (site.supportUrl.includes("appscope_support")) {
    blockers.push("Подтвердить контакт поддержки");
  }
  return blockers;
}
