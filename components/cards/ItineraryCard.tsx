"use client";

import type { BuildItineraryInput, ItineraryBlock, ItineraryDay } from "@/lib/schema";
import { useImage } from "./useImage";

function Block({
  label,
  block,
  accent,
  destination,
}: {
  label: string;
  block: ItineraryBlock;
  accent: string;
  destination: string;
}) {
  const query = block.imageQuery || `${block.title} ${destination}`;
  const img = useImage(query, "destination");
  return (
    <div className="flex gap-3">
      <div className="shrink-0 w-16">
        <div className={`text-[10px] uppercase tracking-[0.14em] ${accent} font-medium drop-shadow`}>{label}</div>
        {block.durationHours && (
          <div className="text-[10px] text-white/60 mt-0.5 tabular-nums drop-shadow">~{block.durationHours}h</div>
        )}
      </div>
      <div className="flex-1 min-w-0 flex gap-3">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-black/40 border border-white/10">
          {img ? (
            <img src={img} alt={block.title} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 animate-pulse bg-white/5" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium leading-snug drop-shadow">{block.title}</div>
          <div className="text-xs text-white/75 leading-relaxed mt-1">{block.description}</div>
          {block.tip && (
            <div className="text-[11px] text-seafoam mt-2 flex items-start gap-1">
              <span>💡</span>
              <span className="italic">{block.tip}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DayCard({ day, destination }: { day: ItineraryDay; destination: string }) {
  const vibeQuery = day.vibeImageQuery || `${day.theme} ${destination}`;
  const vibeImg = useImage(vibeQuery, "destination");
  return (
    <div className="relative rounded-2xl border border-[var(--card-border)] overflow-hidden flex flex-col">
      {/* background vibe image */}
      <div className="absolute inset-0 -z-10">
        {vibeImg ? (
          <img src={vibeImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-[var(--card)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/85 to-black/95" />
      </div>

      <div className="relative p-5 flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-lagoon font-medium drop-shadow">
              Day {day.dayNumber}
            </div>
            <div className="text-base font-semibold tracking-tight mt-0.5 drop-shadow">{day.theme}</div>
          </div>
          {day.date && <div className="text-[11px] text-white/60 drop-shadow">{day.date}</div>}
        </div>
        <div className="flex flex-col gap-4">
          {day.morning && (
            <Block label="Morning" block={day.morning} accent="text-amber-300" destination={destination} />
          )}
          {day.afternoon && (
            <Block label="Afternoon" block={day.afternoon} accent="text-sky-300" destination={destination} />
          )}
          {day.evening && (
            <Block label="Evening" block={day.evening} accent="text-fuchsia-300" destination={destination} />
          )}
        </div>
      </div>
    </div>
  );
}

export function ItineraryView({ data }: { data: BuildItineraryInput }) {
  return (
    <div className="my-4">
      <div className="mb-4">
        <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-1">
          {data.totalDays}-day itinerary · {data.destination}
        </div>
        <div className="text-sm text-[var(--fg)]/85">{data.summary}</div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 min-w-0">
        {data.days.map((d) => (
          <DayCard key={d.dayNumber} day={d} destination={data.destination} />
        ))}
      </div>
      <div className="text-[10px] text-[var(--muted)]/70 mt-4 text-center">
        Sample itinerary · Adjust by asking "swap day 2" or "add a beach day"
      </div>
    </div>
  );
}
