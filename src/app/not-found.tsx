import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start px-4 py-20 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">Страница не найдена</h1>
      <p className="mt-3 text-ink/75">
        Такого адреса нет. Можно вернуться на главную или открыть карточку шаблона.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex rounded-md border border-ink/15 bg-card px-4 py-3 font-medium hover:border-ink/30"
        >
          На главную
        </Link>
        <Link
          href="/budget/"
          className="inline-flex rounded-md border border-ink/15 bg-card px-4 py-3 font-medium hover:border-ink/30"
        >
          К шаблону
        </Link>
        <BuyButton source="404" />
      </div>
    </div>
  );
}
