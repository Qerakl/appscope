import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  caption?: string;
  className?: string;
};

export function SheetFrame({ children, caption, className = "" }: Props) {
  return (
    <figure className={`sheet-chrome ${className}`}>
      <div className="sheet-chrome__bar" aria-hidden>
        <span className="sheet-chrome__dot" />
        <span className="sheet-chrome__dot" />
        <span className="sheet-chrome__dot" />
        <span className="ml-3 truncate text-xs font-medium text-muted">
          docs.google.com/spreadsheets · Бюджет по полочкам
        </span>
      </div>
      <div className="bg-surface">{children}</div>
      {caption ? (
        <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
