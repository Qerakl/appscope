import type { ReactNode } from "react";
import { buyUrl, site } from "@/config/site";

type Props = {
  source: string;
  className?: string;
  children?: ReactNode;
  variant?: "primary" | "inverse" | "ghost";
};

const variants = {
  primary:
    "bg-ink text-white hover:bg-black shadow-lift focus-visible:outline-ink",
  inverse:
    "bg-surface text-ink hover:bg-mist shadow-lift focus-visible:outline-surface",
  ghost:
    "bg-transparent text-ink border border-line hover:border-ink/40 hover:bg-surface/80 focus-visible:outline-ink",
};

export function BuyButton({
  source,
  className = "",
  children,
  variant = "primary",
}: Props) {
  return (
    <a
      href={buyUrl(source)}
      data-analytics="buy-click"
      data-source={source}
      className={`inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-center text-base font-semibold tracking-tight transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`}
      rel="noopener noreferrer"
    >
      {children ?? `Купить за ${site.priceRub} ₽ в Telegram`}
    </a>
  );
}
