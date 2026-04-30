"use client";

import type { CompareTransportInput, TransportMode } from "@/lib/schema";
import { useImage } from "./useImage";

const MODE_ICON: Record<TransportMode["mode"], string> = {
  Walking: "🚶",
  "Public Transit": "🚌",
  Subway: "🚇",
  Tram: "🚊",
  Train: "🚆",
  Taxi: "🚖",
  "Uber/Lyft": "🚗",
  "Rental Car": "🚙",
  "Bike Share": "🚲",
  Scooter: "🛴",
};

const MODE_BOOKING_QUERY: Partial<Record<TransportMode["mode"], (dest: string) => string>> = {
  "Rental Car": (d) => `https://www.google.com/search?q=${encodeURIComponent(`car rental ${d}`)}`,
  "Uber/Lyft": () => "https://m.uber.com/",
  "Public Transit": (d) => `https://www.google.com/search?q=${encodeURIComponent(`public transit ${d} day pass`)}`,
  "Bike Share": (d) => `https://www.google.com/search?q=${encodeURIComponent(`bike share ${d}`)}`,
  Train: (d) => `https://www.google.com/search?q=${encodeURIComponent(`train ${d}`)}`,
};

function ModeRow({ mode: m, destination }: { mode: TransportMode; destination: string }) {
  const fallbackQuery = `${m.mode} ${destination}`;
  const img = useImage(m.imageQuery || fallbackQuery, "destination");
  const bookingHref = MODE_BOOKING_QUERY[m.mode]?.(destination);
  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden flex flex-col hover:border-lagoon/40 transition-colors">
      <div className="relative w-full h-28 bg-[var(--card-border)] shrink-0">
        {img ? (
          <img src={img} alt={m.mode} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--card-border)] to-transparent animate-pulse" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/30 to-transparent" />
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg leading-none drop-shadow">{MODE_ICON[m.mode] ?? "🚗"}</span>
            <span className="text-sm font-semibold tracking-tight drop-shadow">{m.mode}</span>
          </div>
          <div className="text-right">
            <div className="text-base font-semibold tabular-nums leading-none drop-shadow">${m.avgCostPerDayUsd}</div>
            <div className="text-[10px] text-[var(--muted)] mt-0.5">/ day</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="text-[12px] text-[var(--fg)]/85 leading-snug">{m.bestFor}</div>

        <div className="flex flex-col gap-1 border-t border-[var(--card-border)] pt-2">
          {m.pros.map((p, i) => (
            <div key={`p${i}`} className="flex items-start gap-1.5 text-[11px] text-[var(--fg)]/75 leading-snug">
              <span className="text-lagoon mt-[1px]">+</span>
              <span>{p}</span>
            </div>
          ))}
          {m.cons.map((c, i) => (
            <div key={`c${i}`} className="flex items-start gap-1.5 text-[11px] text-[var(--muted)] leading-snug">
              <span className="text-[var(--fg)]/30 mt-[1px]">−</span>
              <span>{c}</span>
            </div>
          ))}
        </div>

        {(m.costPerShortTripUsd != null || bookingHref) && (
          <div className="flex items-center justify-between text-[10px] text-[var(--muted)] tabular-nums border-t border-[var(--card-border)] pt-2">
            {m.costPerShortTripUsd != null ? (
              <span>~${m.costPerShortTripUsd} per short trip</span>
            ) : (
              <span />
            )}
            {bookingHref && (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lagoon transition-colors"
              >
                Find ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function TransportComparison({ data }: { data: CompareTransportInput }) {
  return (
    <div className="my-4">
      <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-2">
        Getting around {data.destination}
      </div>
      <div className="rounded-xl border border-lagoon/30 bg-lagoon/5 p-3 mb-3 flex items-start gap-2">
        <span className="text-lagoon text-sm mt-0.5">→</span>
        <span className="text-[13px] text-[var(--fg)]/90 leading-snug">{data.recommendation}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 min-w-0">
        {data.modes.map((m) => (
          <ModeRow key={m.mode} mode={m} destination={data.destination} />
        ))}
      </div>
    </div>
  );
}
