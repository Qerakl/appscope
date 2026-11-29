import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const frontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  publishedAt: z.coerce.string(),
  tags: z.array(z.string()).default([]),
});

export type ArticleMeta = z.infer<typeof frontmatterSchema> & {
  readingHint: string;
};

export type Article = ArticleMeta & {
  body: string;
};

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function readingHint(body: string): string {
  const words = body.trim().split(/\s+/).length;
  const minutes = Math.max(3, Math.round(words / 180));
  return `${minutes} мин`;
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const meta = frontmatterSchema.parse(data);
      return { ...meta, readingHint: readingHint(content) };
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getArticle(slug: string): Article | null {
  const file = path.join(ARTICLES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const meta = frontmatterSchema.parse(data);
  if (meta.slug !== slug) {
    throw new Error(`Slug mismatch in ${file}`);
  }
  return { ...meta, body: content, readingHint: readingHint(content) };
}

export function getArticleSlugs(): string[] {
  return getAllArticles().map((a) => a.slug);
}
