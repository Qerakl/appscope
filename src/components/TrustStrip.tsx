const items = [
  "Разовая оплата",
  "Личная копия, не общая ссылка",
  "Без подписки и банковских логинов",
  "Только Google Таблицы",
];

type Props = {
  tone?: "light" | "dark";
};

export function TrustStrip({ tone = "light" }: Props) {
  const color = tone === "dark" ? "text-white/70 border-white/15" : "text-muted border-line";
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-2 text-sm ${color}`}>
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-2">
          <span className="h-1 w-1 rounded-sm bg-current opacity-60" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}
