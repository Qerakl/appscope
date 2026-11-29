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
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Блог
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Короткие разборы учёта с примерами. В конце каждой статьи — ссылка на
        готовый шаблон.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/blog/${article.slug}/`}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {article.readingHint}
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold leading-snug">
                {article.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {article.description}
              </p>
              <span className="mt-5 text-sm font-semibold text-teal">Читать</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
