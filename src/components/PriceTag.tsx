import { site } from "@/config/site";

function formatRub(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n) + "\u00a0₽";
}

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** На тёмном фоне — светлее зачёркнутая цена */
  tone?: "light" | "dark";
  showLabel?: boolean;
};

const sizes = {
  sm: {
    old: "text-sm",
    now: "text-lg font-semibold",
    gap: "gap-1.5",
  },
  md: {
    old: "text-base",
    now: "text-2xl font-semibold",
    gap: "gap-2",
  },
  lg: {
    old: "text-xl sm:text-2xl",
    now: "text-4xl font-semibold",
    gap: "gap-2.5",
  },
};

export function PriceTag({
  className = "",
  size = "lg",
  tone = "light",
  showLabel = false,
}: Props) {
  const s = sizes[size];
  const oldTone = tone === "dark" ? "text-white/45" : "text-muted";
  const nowTone = tone === "dark" ? "text-white" : "text-ink";

  return (
    <span className={`inline-flex flex-wrap items-baseline ${s.gap} ${className}`}>
      <span className={`font-display tabular-nums line-through decoration-2 ${oldTone} ${s.old}`}>
        {formatRub(site.priceOldRub)}
      </span>
      <span className={`font-display tabular-nums tracking-tight ${nowTone} ${s.now}`}>
        {formatRub(site.priceRub)}
      </span>
      {showLabel ? (
        <span className={`text-sm font-medium ${oldTone}`}>{site.priceLabel}</span>
      ) : null}
    </span>
  );
}
