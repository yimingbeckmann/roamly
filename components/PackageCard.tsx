import type { Package } from "@/lib/schema";
import { RouteGlobe } from "./RouteGlobe";

const variantStyle: Record<
  Package["label"],
  { tag: string; tagBg: string; ring: string; topBar: string }
> = {
  "Best Overall": {
    tag: "text-lagoon",
    tagBg: "bg-lagoon/10 border-lagoon/30",
    ring: "ring-lagoon/15",
    topBar: "bg-lagoon",
  },
  Cheapest: {
    tag: "text-seafoam",
    tagBg: "bg-seafoam/10 border-seafoam/30",
    ring: "ring-seafoam/15",
    topBar: "bg-seafoam",
  },
  Fastest: {
    tag: "text-sand",
    tagBg: "bg-sand/10 border-sand/25",
    ring: "ring-sand/15",
    topBar: "bg-sand",
  },
};

export function PackageCard({ pkg }: { pkg: Package }) {
  const v = variantStyle[pkg.label];
  const hours = Math.floor(pkg.flight.durationHours);
  const mins = Math.round((pkg.flight.durationHours - hours) * 60);
  const stopsLabel =
    pkg.flight.stops === 0 ? "Nonstop" : `${pkg.flight.stops} stop${pkg.flight.stops > 1 ? "s" : ""}`;

  return (
    <div
      className={`relative rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-5 ring-1 ${v.ring} transition hover:translate-y-[-2px] hover:shadow-xl hover:shadow-black/30 flex flex-col gap-4 overflow-hidden`}
    >
      <div className={`absolute inset-x-5 top-0 h-px ${v.topBar} opacity-70`} aria-hidden />
      <div className="flex items-start justify-between gap-2">
        <span
          className={`text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-md border ${v.tagBg} ${v.tag} font-medium whitespace-nowrap`}
        >
          {pkg.label}
        </span>
        <div className="text-right shrink-0">
          <div className="text-xl font-semibold tabular-nums leading-none">${pkg.totalPrice.toLocaleString()}</div>
          <div className="text-[11px] text-[var(--muted)] mt-1">total</div>
        </div>
      </div>

      <div>
        <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] mb-1">Flight</div>
        <div className="text-sm font-medium">{pkg.flight.airline}</div>
        <div className="text-xs text-[var(--muted)] mt-0.5">
          {pkg.flight.departureCity} → {pkg.flight.arrivalCity}
        </div>
        <div className="text-xs text-[var(--muted)] mt-1 flex gap-3">
          <span>{hours}h {mins > 0 ? `${mins}m` : ""}</span>
          <span>·</span>
          <span>{stopsLabel}</span>
        </div>
      </div>

      <div>
        <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] mb-1">Hotel</div>
        <div className="text-sm font-medium">{pkg.hotel.name}</div>
        <div className="text-xs text-[var(--muted)] mt-0.5">{pkg.hotel.neighborhood}</div>
        <div className="text-xs text-[var(--muted)] mt-1 flex gap-3 tabular-nums">
          <span>
            {"★".repeat(Math.round(pkg.hotel.rating))}
            <span className="text-[var(--muted)]/50">{"★".repeat(5 - Math.round(pkg.hotel.rating))}</span>
          </span>
          <span>·</span>
          <span>{pkg.hotel.nights} nights</span>
          <span>·</span>
          <span>${pkg.hotel.pricePerNight}/night</span>
        </div>
      </div>

      <div className="text-xs leading-relaxed text-[var(--fg)]/85 border-t border-[var(--card-border)] pt-3">
        {pkg.tradeoff}
      </div>

      <div className="text-[10px] text-[var(--muted)]/70 mt-auto">Sample itinerary — prices illustrative</div>
    </div>
  );
}

export function PackageRow({ packages }: { packages: Package[] }) {
  const order: Package["label"][] = ["Best Overall", "Cheapest", "Fastest"];
  const sorted = [...packages].sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
  const hasCoords = sorted.every(
    (p) =>
      typeof p.flight.departureLat === "number" &&
      typeof p.flight.departureLng === "number" &&
      typeof p.flight.arrivalLat === "number" &&
      typeof p.flight.arrivalLng === "number"
  );
  return (
    <div className="my-4 grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-6 items-start">
      {hasCoords && (
        <div className="hidden lg:block lg:sticky lg:top-20">
          <RouteGlobe packages={sorted} />
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 min-w-0">
        {sorted.map((pkg, i) => (
          <PackageCard key={`${pkg.label}-${i}`} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}
