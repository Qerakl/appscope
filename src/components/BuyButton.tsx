import type { ReactNode } from "react";
import { buyUrl } from "@/config/site";

type Props = {
  source: string;
  className?: string;
  children?: ReactNode;
};

export function BuyButton({ source, className = "", children }: Props) {
  return (
    <a
      href={buyUrl(source)}
      data-analytics="buy-click"
      data-source={source}
      className={`inline-flex items-center justify-center rounded-md bg-green px-5 py-3 text-center text-base font-semibold text-white shadow-sm transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green ${className}`}
      rel="noopener noreferrer"
    >
      {children ?? "Купить в Telegram"}
    </a>
  );
}
