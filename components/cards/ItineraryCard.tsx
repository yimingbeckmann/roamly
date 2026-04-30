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
        <div className={`text-[10px] uppercase tracking-[0.14em] ${accent} font-medium`}>{label}</div>
        {block.durationHours && (
          <div className="text-[10px] text-[var(--muted)] mt-0.5 tabular-nums">~{block.durationHours}h</div>
        )}
      </div>
      <div className="flex-1 min-w-0 flex gap-3">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[var(--card-border)]">
          {img ? (
            <img src={img} alt={block.title} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 animate-pulse bg-[var(--card-border)]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium leading-snug">{block.title}</div>
          <div className="text-xs text-[var(--fg)]/70 leading-relaxed mt-1">{block.description}</div>
          {block.tip && (
            <div className="text-[11px] text-seafoam/85 mt-2 flex items-start gap-1">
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
  return (
    <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-2 border-b border-[var(--card-border)] pb-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.16em] text-lagoon font-medium">Day {day.dayNumber}</div>
          <div className="text-base font-semibold tracking-tight mt-0.5">{day.theme}</div>
        </div>
        {day.date && <div className="text-[11px] text-[var(--muted)]">{day.date}</div>}
      </div>
      <div className="flex flex-col gap-4">
        {day.morning && <Block label="Morning" block={day.morning} accent="text-amber-300" destination={destination} />}
        {day.afternoon && <Block label="Afternoon" block={day.afternoon} accent="text-sky-300" destination={destination} />}
        {day.evening && <Block label="Evening" block={day.evening} accent="text-fuchsia-300" destination={destination} />}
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
