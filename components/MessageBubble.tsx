"use client";

import ReactMarkdown from "react-markdown";

export function MessageBubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  if (role === "user") {
    return (
      <div className="flex justify-end my-2">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[var(--card)] border border-[var(--card-border)] px-4 py-2.5 text-sm leading-relaxed">
          {children}
        </div>
      </div>
    );
  }

  // Assistant: render markdown so any stray ** or ### the model emits looks clean.
  if (typeof children === "string") {
    return (
      <div className="my-2 text-sm leading-relaxed text-[var(--fg)]/90 px-1 max-w-3xl">
        <ReactMarkdown
          components={{
            p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
            strong: ({ children }) => <strong className="font-semibold text-[var(--fg)]">{children}</strong>,
            em: ({ children }) => <em className="text-[var(--fg)]/80">{children}</em>,
            h1: ({ children }) => <h1 className="text-base font-semibold mt-3 mb-1">{children}</h1>,
            h2: ({ children }) => <h2 className="text-base font-semibold mt-3 mb-1">{children}</h2>,
            h3: ({ children }) => <h3 className="text-sm font-semibold mt-3 mb-1 text-lagoon">{children}</h3>,
            ul: ({ children }) => <ul className="my-2 pl-4 space-y-1 list-disc list-outside">{children}</ul>,
            ol: ({ children }) => <ol className="my-2 pl-4 space-y-1 list-decimal list-outside">{children}</ol>,
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            a: ({ children, href }) => (
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-lagoon hover:underline">
                {children}
              </a>
            ),
            code: ({ children }) => (
              <code className="px-1 py-0.5 rounded bg-white/5 text-xs font-mono">{children}</code>
            ),
          }}
        >
          {children}
        </ReactMarkdown>
      </div>
    );
  }

  return <div className="my-2 text-sm leading-relaxed text-[var(--fg)]/90 px-1 max-w-3xl">{children}</div>;
}
