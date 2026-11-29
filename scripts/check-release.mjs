import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

// Скрипт для Node без TS: дублируем проверки заглушек.
const fs = await import("node:fs");
const path = await import("node:path");
const root = path.resolve(import.meta.dirname, "..");
const siteFile = fs.readFileSync(path.join(root, "src/config/site.ts"), "utf8");

const blockers = [];
if (siteFile.includes("appscope_budget_bot")) {
  blockers.push("Заменить telegramBotUrl на реального бота");
}
if (siteFile.includes("REPLACE_DEMO_ID")) {
  blockers.push("Подставить URL публичного демо Google Таблиц");
}
if (siteFile.includes("appscope_support")) {
  blockers.push("Подтвердить контакт поддержки");
}
if (!fs.existsSync(path.join(root, "public/shots/pair.svg"))) {
  blockers.push("Нет скриншотов в public/shots");
}

if (blockers.length) {
  console.log("До публичной выкладки осталось:");
  for (const item of blockers) console.log(" -", item);
  process.exitCode = 0;
} else {
  console.log("Публичные заглушки в конфиге не найдены.");
}

void require;
