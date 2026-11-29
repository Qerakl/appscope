-- Пример сидов, зеркалирующих src/content (для будущей CMS).
-- Не содержит секретов и ссылок платной выдачи.

INSERT INTO tags (slug, name) VALUES
  ('para', 'пара'),
  ('uchet', 'учёт'),
  ('plan-fakt', 'план-факт'),
  ('semya', 'семья'),
  ('god', 'год'),
  ('byudzhet', 'бюджет');

INSERT INTO products (
  slug, name, headline, subheadline, price_rub, price_label, is_published, sort_order
) VALUES (
  'budget',
  'Бюджет по полочкам',
  'Бюджет для пары в Google Таблицах',
  'Посчитайте, сколько каждый вносит на общие расходы, и узнайте, кто кому переводит после оплат.',
  500,
  'Разовая оплата',
  true,
  1
);

INSERT INTO site_settings (key, value) VALUES
  ('public', '{"domain":"https://appscope.ru","locale":"ru"}'::jsonb);
