import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/BuyButton";
import { Markdown } from "@/components/Markdown";
import { getAllArticles, getArticle, getArticleSlugs } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}/`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = getAllArticles()
    .filter((a) => a.slug !== slug)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm text-muted">
        <Link href="/blog/" className="hover:text-ink">
          Блог
        </Link>
        <span className="mx-2">/</span>
        {article.readingHint}
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg text-muted">{article.description}</p>
      <div className="prose-appscope mt-8">
        <Markdown source={article.body} />
      </div>

      <aside className="mt-12 rounded-2xl border border-line bg-surface p-6 shadow-lift">
        <p className="font-display text-xl font-semibold">
          Готовый шаблон под этот сценарий
        </p>
        <p className="mt-2 text-muted">
          «Бюджет по полочкам» — <span className="line-through text-muted">1&nbsp;500&nbsp;₽</span>{" "}
          499&nbsp;₽, выдача личной копии в Telegram.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <BuyButton source={`blog_${article.slug}`} />
          <Link
            href="/budget/"
            className="inline-flex items-center px-2 py-2 text-sm font-semibold text-ink hover:underline"
          >
            Карточка шаблона
          </Link>
        </div>
      </aside>

      {others.length > 0 && (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="font-display text-xl font-semibold">Ещё статьи</h2>
          <ul className="mt-4 space-y-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/blog/${item.slug}/`}
                  className="font-semibold text-ink hover:underline"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
