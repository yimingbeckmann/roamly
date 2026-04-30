"use client";

import type { Activity, ShowActivitiesInput } from "@/lib/schema";
import { useImage } from "./useImage";

const categoryStyle: Record<Activity["category"], { tag: string; bg: string }> = {
  Food: { tag: "text-amber-300", bg: "bg-amber-300/10 border-amber-300/30" },
  Culture: { tag: "text-lagoon", bg: "bg-lagoon/10 border-lagoon/30" },
  Outdoor: { tag: "text-seafoam", bg: "bg-seafoam/10 border-seafoam/30" },
  Nightlife: { tag: "text-fuchsia-300", bg: "bg-fuchsia-300/10 border-fuchsia-300/30" },
  Shopping: { tag: "text-sky-300", bg: "bg-sky-300/10 border-sky-300/30" },
  Wellness: { tag: "text-emerald-300", bg: "bg-emerald-300/10 border-emerald-300/30" },
  Family: { tag: "text-rose-300", bg: "bg-rose-300/10 border-rose-300/30" },
  Adventure: { tag: "text-orange-300", bg: "bg-orange-300/10 border-orange-300/30" },
  Unique: { tag: "text-sand", bg: "bg-sand/10 border-sand/25" },
};

interface Props {
  activity: Activity;
  destination: string;
  onAdd: (activity: Activity) => void;
}

export function ActivityCard({ activity: a, destination, onAdd }: Props) {
  const img = useImage(`${a.name} ${destination}`, "destination");
  const v = categoryStyle[a.category];
  const hours = a.durationHours;
  const durLabel = hours < 1 ? `${Math.round(hours * 60)}m` : hours < 4 ? `${hours}h` : `Half day`;
  const searchHref = `https://www.google.com/search?q=${encodeURIComponent(`${a.name} ${destination}`)}`;

  return (
    <div
      onClick={() => onAdd(a)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onAdd(a);
      }}
      className="group relative text-left rounded-2xl border border-[var(--card-border)] bg-[var(--card)] overflow-hidden transition hover:translate-y-[-2px] hover:border-lagoon/50 flex flex-col cursor-pointer"
    >
      <div className="relative w-full h-32 bg-[var(--card-border)] shrink-0">
        {img ? (
          <img src={img} alt={a.name} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--card-border)] to-transparent animate-pulse" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)]/95 via-[var(--card)]/30 to-transparent" />
        <div className="absolute top-2 left-2">
          <span className={`text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-md border ${v.bg} ${v.tag} font-medium backdrop-blur-sm`}>
            {a.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <div>
          <div className="text-sm font-semibold tracking-tight leading-snug">{a.name}</div>
          {a.neighborhood && (
            <div className="text-[11px] text-[var(--muted)] mt-0.5">{a.neighborhood}</div>
          )}
        </div>
        <div className="text-[12px] text-[var(--fg)]/75 leading-snug line-clamp-3">{a.description}</div>
        <div className="flex items-center gap-3 text-[11px] text-[var(--muted)] tabular-nums border-t border-[var(--card-border)] pt-2 mt-1">
          <span>{durLabel}</span>
          <span>·</span>
          <span>{a.costTier}</span>
          <span>·</span>
          <span>{a.bestTimeOfDay}</span>
          <a
            href={searchHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto text-[var(--muted)] hover:text-lagoon transition-colors"
          >
            ↗
          </a>
          <span className="text-lagoon group-hover:translate-x-0.5 transition-transform">+ Add</span>
        </div>
      </div>
    </div>
  );
}

export function ActivityGrid({
  data,
  onAdd,
}: {
  data: ShowActivitiesInput;
  onAdd: (a: Activity) => void;
}) {
  return (
    <div className="my-4">
      <div className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
        Things to do in {data.destination}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 min-w-0">
        {data.activities.map((a) => (
          <ActivityCard key={a.name} activity={a} destination={data.destination} onAdd={onAdd} />
        ))}
      </div>
      <div className="text-[11px] text-[var(--muted)]/70 mt-3 text-center">
        Click an activity to add it to your plan, or just say "build my itinerary"
      </div>
    </div>
  );
}
