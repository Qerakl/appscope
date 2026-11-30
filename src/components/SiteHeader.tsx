import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { site } from "@/config/site";

const links = [
  { href: "/budget/", label: "Шаблон" },
  { href: "/blog/", label: "Блог" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl"
        >
          {site.siteName}
          <span className="text-muted">.</span>
        </Link>
        <nav aria-label="Основное" className="flex items-center gap-4 sm:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition hover:text-ink sm:text-base"
            >
              {link.label}
            </Link>
          ))}
          <BuyButton
            source="seo_header"
            className="hidden px-4 py-2.5 text-sm sm:inline-flex"
          >
            Купить · {site.priceRub}&nbsp;₽
          </BuyButton>
        </nav>
      </div>
    </header>
  );
}
