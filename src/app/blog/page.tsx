import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Блог о бюджете и Google Таблицах",
  description:
    "Практические статьи: бюджет пары, таблица расходов на месяц и семейный учёт в Google Таблицах.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">Блог</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink/75">
        Короткие разборы учёта с примерами. В конце каждой статьи — ссылка на
        готовый шаблон.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/blog/${article.slug}/`}
              className="flex h-full flex-col rounded-xl border border-ink/10 bg-card p-5 shadow-sm transition hover:shadow-sheet"
            >
              <p className="text-xs uppercase tracking-wide text-ink/50">
                {article.readingHint}
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold leading-snug">
                {article.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                {article.description}
              </p>
              <span className="mt-4 text-sm font-medium text-blue">Читать</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
