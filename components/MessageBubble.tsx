"use client";

import ReactMarkdown from "react-markdown";

export function MessageBubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  if (role === "user") {
    return (
      <div className="flex justify-end my-3">
        <div
          className="max-w-[80%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm leading-relaxed text-white"
          style={{
            background:
              "linear-gradient(135deg, rgba(239,159,39,0.18) 0%, rgba(244,117,96,0.14) 100%)",
            border: "1px solid rgba(239,159,39,0.25)",
            boxShadow: "0 8px 24px -12px rgba(239,159,39,0.4)",
          }}
        >
          {children}
        </div>
      </div>
    );
  }

  if (typeof children === "string") {
    return (
      <div className="flex gap-3 my-3 max-w-3xl">
        <div className="flex-shrink-0 mt-0.5">
          <div
            className="size-7 rounded-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(239,159,39,0.2) 0%, rgba(124,108,224,0.2) 100%)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            <span className="size-1.5 rounded-full bg-sunset shadow-[0_0_8px_var(--sunset)]" />
          </div>
        </div>
        <div className="text-sm leading-relaxed text-[var(--fg)]/90 flex-1 pt-0.5">
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
              strong: ({ children }) => <strong className="font-semibold text-[var(--fg)]">{children}</strong>,
              em: ({ children }) => <em className="text-[var(--fg)]/80">{children}</em>,
              h1: ({ children }) => <h1 className="text-base font-semibold mt-3 mb-1">{children}</h1>,
              h2: ({ children }) => <h2 className="text-base font-semibold mt-3 mb-1">{children}</h2>,
              h3: ({ children }) => <h3 className="text-sm font-semibold mt-3 mb-1 text-sunset">{children}</h3>,
              ul: ({ children }) => <ul className="my-2 pl-4 space-y-1 list-disc list-outside marker:text-sunset/60">{children}</ul>,
              ol: ({ children }) => <ol className="my-2 pl-4 space-y-1 list-decimal list-outside marker:text-sunset/60">{children}</ol>,
              li: ({ children }) => <li className="leading-relaxed">{children}</li>,
              a: ({ children, href }) => (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-sunset hover:underline">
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
      </div>
    );
  }

  return <div className="my-3 text-sm leading-relaxed text-[var(--fg)]/90 px-1 max-w-3xl">{children}</div>;
}
