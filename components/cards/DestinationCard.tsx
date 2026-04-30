"use client";

import type { Destination, ShowDestinationsInput } from "@/lib/schema";
import { useImage } from "./useImage";

interface Props {
  destination: Destination;
  onPick: (destination: Destination) => void;
}

export function DestinationCard({ destination: d, onPick }: Props) {
  const img = useImage(d.imageQuery, "destination");
  const flightsHref = `https://www.google.com/travel/flights?q=flights+to+${encodeURIComponent(d.name)}`;
  return (
    <div
      onClick={() => onPick(d)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onPick(d);
      }}
      className="group relative text-left rounded-2xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden transition hover:translate-y-[-2px] hover:border-lagoon/50 hover:shadow-xl hover:shadow-black/30 flex flex-col cursor-pointer"
    >
      <div className="relative w-full h-40 bg-[var(--card-border)] shrink-0">
        {img ? (
          <img src={img} alt={d.name} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--card-border)] to-transparent animate-pulse" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/30 to-transparent" />
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2">
          <div className="text-[10px] uppercase tracking-[0.14em] text-seafoam font-medium px-2 py-1 rounded-md border border-seafoam/30 bg-seafoam/10 backdrop-blur-sm whitespace-nowrap">
            {d.vibe}
          </div>
          <div className="text-[11px] text-[var(--muted)] tabular-nums whitespace-nowrap drop-shadow">
            ${d.estimatedBudgetMinUsd.toLocaleString()}–{d.estimatedBudgetMaxUsd.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div>
          <div className="text-base font-semibold tracking-tight">{d.name}</div>
          <div className="text-xs text-[var(--muted)] mt-0.5 leading-snug">{d.hookLine}</div>
        </div>

        <div className="flex flex-col gap-1">
          {d.pros.slice(0, 3).map((p, i) => (
            <div key={`p${i}`} className="flex items-start gap-1.5 text-[12px] text-[var(--fg)]/85 leading-snug">
              <span className="text-lagoon mt-[2px]">+</span>
              <span>{p}</span>
            </div>
          ))}
          {d.cons.slice(0, 2).map((c, i) => (
            <div key={`c${i}`} className="flex items-start gap-1.5 text-[12px] text-[var(--muted)] leading-snug">
              <span className="text-[var(--fg)]/30 mt-[2px]">−</span>
              <span>{c}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] border-t border-[var(--card-border)] pt-3">
          <span>Best: {d.bestMonths}</span>
          <a
            href={flightsHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[var(--muted)] hover:text-lagoon transition-colors"
          >
            Flights ↗
          </a>
        </div>
        <div className="text-[10px] text-lagoon group-hover:translate-x-0.5 transition-transform text-right -mt-2">Pick →</div>
      </div>
    </div>
  );
}

export function DestinationGrid({
  data,
  onPick,
}: {
  data: ShowDestinationsInput;
  onPick: (d: Destination) => void;
}) {
  return (
    <div className="my-4">
      {data.intro && (
        <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-3">{data.intro}</div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 min-w-0">
        {data.destinations.map((d) => (
          <DestinationCard key={d.name} destination={d} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}
