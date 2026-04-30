"use client";

import type { LiveResearchResult } from "@/lib/schema";

function hostFromUrl(u: string): string {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
}

export function LiveSearchCard({ data }: { data: LiveResearchResult }) {
  return (
    <div className="my-3 rounded-2xl border border-lagoon/30 bg-gradient-to-br from-lagoon/8 to-transparent overflow-hidden">
      <div className="px-4 py-3 border-b border-lagoon/20 flex items-center gap-2">
        <span className="size-2 rounded-full bg-lagoon animate-pulse" aria-hidden />
        <span className="text-[10px] uppercase tracking-[0.16em] text-lagoon font-medium">
          Live · Google Search via Gemini
        </span>
      </div>
      <div className="p-4 flex flex-col gap-3">
        <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          Q: {data.question}
        </div>
        <div className="text-sm text-[var(--fg)]/90 leading-relaxed">{data.answer}</div>
        {data.sources.length > 0 && (
          <div className="flex flex-col gap-1.5 border-t border-[var(--card-border)] pt-3">
            <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] mb-1">Sources</div>
            <div className="flex flex-wrap gap-1.5">
              {data.sources.slice(0, 8).map((s, i) => (
                <a
                  key={i}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.title || s.url}
                  className="text-[11px] px-2 py-1 rounded-md border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]/75 hover:border-lagoon/50 hover:text-lagoon transition-colors max-w-[260px] truncate"
                >
                  {hostFromUrl(s.url)} ↗
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
