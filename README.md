# AppScope — витрина appscope.ru

Статический сайт на **Next.js App Router** (TypeScript + Tailwind). Продажа шаблона «Бюджет по полочкам» ведёт в Telegram; на сайте нет корзины, оплаты и сбора почты.

## Команды

```bash
npm ci
npm run dev          # локально
npm run build        # → папка out/
npm run lint
npm run check:release
```

Превью сборки: `npx serve out`.

## Маршруты

| URL | Страница |
| --- | --- |
| `/` | Главная |
| `/budget/` | Карточка товара |
| `/blog/` | Оглавление |
| `/blog/<slug>/` | Статья |
| `/privacy/` | Политика |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Конфиг

Публичные ссылки: `src/config/site.ts` (Zod).  
Товар и FAQ: `src/content/product.ts`.  
Статьи: `content/articles/*.md`.

Секреты бота и выдачи — **только** в `budget-polochki/shop/.env`, не в этом репозитории.

## БД

Нормализованная схема PostgreSQL: `db/schema.sql` + `db/seed.sql`.  
Первый релиз читает контент из файлов; SQL — каноническая модель под будущую CMS.

## Выкладка

1. Подставить реальные `telegramBotUrl`, `demoUrl`, `supportUrl`.
2. Заменить SVG в `public/shots/` на WebP/AVIF скрины живой таблицы.
3. `npm run build`
4. Залить `out/` на сервер, Nginx по образцу `deploy/nginx.appscope.ru.conf` (HTTPS + security headers).
5. Вебмастер / Search Console → sitemap `https://appscope.ru/sitemap.xml`.

## Gitflow

См. [GITFLOW.md](./GITFLOW.md). Ветки: `main`, `develop`, `feature/*`.

## Безопасность

См. [SECURITY.md](./SECURITY.md). CI гоняет lint, build и `npm audit`.

## Чек-лист до публичной выкладки

- [ ] Реальный бот и демо (только просмотр)
- [ ] Контакт поддержки
- [ ] Финальная политика под фактическую аналитику
- [ ] Живые скриншоты вместо SVG-заглушек
- [ ] `npm run build`, проверка `out/`
- [ ] HTTPS + заголовки Nginx
- [ ] Sitemap отправлен в Вебмастер / GSC
