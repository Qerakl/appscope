import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start px-4 py-20 sm:px-6">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">
        Страница не найдена
      </h1>
      <p className="mt-3 text-muted">
        Такого адреса нет. Можно вернуться на главную или открыть карточку шаблона.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex rounded-xl border border-line bg-surface px-4 py-3 font-semibold hover:shadow-lift"
        >
          На главную
        </Link>
        <Link
          href="/budget/"
          className="inline-flex rounded-xl border border-line bg-surface px-4 py-3 font-semibold hover:shadow-lift"
        >
          К шаблону
        </Link>
        <BuyButton source="404" />
      </div>
    </div>
  );
}
