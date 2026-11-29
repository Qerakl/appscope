import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

type Props = {
  source: string;
};

export function Markdown({ source }: Props) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSanitize]}
      components={{
        a: ({ href, children }) => {
          const internal = href?.startsWith("/");
          return (
            <a
              href={href}
              className="font-medium text-ink underline underline-offset-4 decoration-ink/40 hover:decoration-ink"
              {...(internal
                ? {}
                : { rel: "noopener noreferrer", target: "_blank" })}
            >
              {children}
            </a>
          );
        },
        h2: ({ children }) => (
          <h2 className="mt-10 font-display text-2xl font-semibold text-ink">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-8 text-xl font-semibold text-ink">{children}</h3>
        ),
        p: ({ children }) => <p className="mt-4 leading-relaxed text-ink/85">{children}</p>,
        ul: ({ children }) => (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/85">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/85">{children}</ol>
        ),
        table: ({ children }) => (
          <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
              {children}
            </table>
          </div>
        ),
        th: ({ children }) => (
          <th className="border-b border-line bg-mist/60 px-3 py-2.5 font-semibold">{children}</th>
        ),
        td: ({ children }) => (
          <td className="border-b border-line/70 px-3 py-2.5 align-top">{children}</td>
        ),
        strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
      }}
    >
      {source}
    </ReactMarkdown>
  );
}
