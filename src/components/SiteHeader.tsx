import Link from "next/link";
import { site } from "@/config/site";

const links = [
  { href: "/budget/", label: "Шаблон" },
  { href: "/blog/", label: "Блог" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-ink/10 bg-cream/90 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
        >
          {site.siteName}
        </Link>
        <nav aria-label="Основное" className="flex items-center gap-5 text-sm sm:text-base">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ink/80 transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
