-- Нормализованная схема контента AppScope (PostgreSQL).
-- Витрина первого релиза — статический экспорт; этот SQL — каноническая модель
-- и задел под CMS/админку. Сиды зеркалятся в src/content/*.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Справочник тегов блога
CREATE TABLE tags (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug          TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Продукты витрины
CREATE TABLE products (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT NOT NULL UNIQUE,
  name            TEXT NOT NULL,
  headline        TEXT NOT NULL,
  subheadline     TEXT NOT NULL,
  price_rub       INTEGER NOT NULL CHECK (price_rub > 0),
  price_label     TEXT NOT NULL DEFAULT 'Разовая оплата',
  telegram_path   TEXT NOT NULL DEFAULT 'buy',
  demo_url        TEXT,
  is_published    BOOLEAN NOT NULL DEFAULT false,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE product_features (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id    UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  body          TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE product_faqs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id    UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  question      TEXT NOT NULL,
  answer        TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE media_assets (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  path          TEXT NOT NULL UNIQUE,
  alt           TEXT NOT NULL,
  width         INTEGER,
  height        INTEGER,
  kind          TEXT NOT NULL CHECK (kind IN ('screenshot', 'og', 'icon', 'other')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE product_media (
  product_id    UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  media_id      UUID NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  caption       TEXT,
  sort_order    INTEGER NOT NULL DEFAULT 0,
  is_hero       BOOLEAN NOT NULL DEFAULT false,
  PRIMARY KEY (product_id, media_id)
);

CREATE TABLE articles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  description     TEXT NOT NULL,
  body_md         TEXT NOT NULL,
  hero_media_id   UUID REFERENCES media_assets(id) ON DELETE SET NULL,
  is_published    BOOLEAN NOT NULL DEFAULT false,
  published_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE article_tags (
  article_id    UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  tag_id        UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);

CREATE TABLE site_settings (
  key           TEXT PRIMARY KEY,
  value         JSONB NOT NULL,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Индексы под витрину и SEO-выборки
CREATE INDEX idx_products_published ON products (is_published, sort_order);
CREATE INDEX idx_articles_published ON articles (is_published, published_at DESC);
CREATE INDEX idx_product_features_product ON product_features (product_id, sort_order);
CREATE INDEX idx_product_faqs_product ON product_faqs (product_id, sort_order);

COMMENT ON TABLE products IS 'SKU витрины; секреты выдачи и оплаты не хранятся';
COMMENT ON TABLE articles IS 'SEO-статьи блога; body_md без HTML извне без санитизации';
