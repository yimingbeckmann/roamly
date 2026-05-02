"use client";

import { useEffect, useState } from "react";
import type { Package } from "@/lib/schema";
import { useImage } from "./cards/useImage";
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

function parseTripDate(timeStr: string, fallbackOffsetDays = 0): string {
  // Format: "8:45 AM, Jun 10" or "2:20 PM, Jun 11"
  const match = timeStr?.match(/([A-Za-z]{3})\s+(\d{1,2})/);
  if (!match) {
    const d = new Date(Date.now() + fallbackOffsetDays * 86400000);
    return d.toISOString().split("T")[0];
  }
  const [, month, day] = match;
  const year = new Date().getFullYear();
  const date = new Date(`${month} ${day}, ${year}`);
  if (date < new Date()) date.setFullYear(year + 1);
  return date.toISOString().split("T")[0];
}

function hotelUrl(hotelName: string, destination: string, arrivalTime: string, nights: number): string {
  const checkin = parseTripDate(arrivalTime, 8);
  const checkoutDate = new Date(checkin);
  checkoutDate.setDate(checkoutDate.getDate() + nights);
  const checkout = checkoutDate.toISOString().split("T")[0];
  return `https://www.booking.com/search.html?ss=${encodeURIComponent(hotelName + " " + destination)}&checkin=${checkin}&checkout=${checkout}`;
}

function carRentalUrl(destination: string, departureTime: string, nights: number): string {
  const pickup = parseTripDate(departureTime, 7);
  const dropoffDate = new Date(pickup);
  dropoffDate.setDate(dropoffDate.getDate() + nights);
  const dropoff = dropoffDate.toISOString().split("T")[0];
  return `https://www.kayak.com/cars/${encodeURIComponent(destination)}/${pickup}/${dropoff}`;
}

const RATING_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function useRating(query: string) {
  const [data, setData] = useState<{ rating: number | null; count: number | null }>({ rating: null, count: null });
  useEffect(() => {
    if (!query) return;
    fetch(`${RATING_BASE_PATH}/api/rating?query=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((d) => setData({ rating: d.rating ?? null, count: d.count ?? null }))
      .catch(() => null);
  }, [query]);
  return data;
}

function FlightLeg({
  from, to, departs, arrives, duration, stops,
}: {
  from: string; to: string; departs: string; arrives: string;
  duration?: number; stops?: number;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 flex-1">
        <div className="text-xs font-medium text-[var(--fg)]/90 truncate">
          {from} → {to}
        </div>
        <div className="text-[11px] text-[var(--muted)]/80 mt-0.5 tabular-nums">
          {departs}
        </div>
        <div className="text-[11px] text-[var(--muted)]/80 tabular-nums">
          {arrives}
        </div>
      </div>
      <div className="text-right shrink-0 text-[11px] text-[var(--muted)] tabular-nums leading-snug">
        {duration != null && <div>{formatDuration(duration)}</div>}
        {stops != null && <div>{stopsText(stops)}</div>}
      </div>
    </div>
  );
}

function formatDuration(h: number) {
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return `${hrs}h${mins > 0 ? ` ${mins}m` : ""}`;
}

function stopsText(n: number) {
  return n === 0 ? "Nonstop" : `${n} stop${n > 1 ? "s" : ""}`;
}

export function PackageCard({ pkg }: { pkg: Package }) {
  const v = variantStyle[pkg.label];
  const hours = Math.floor(pkg.flight.durationHours);
  const mins = Math.round((pkg.flight.durationHours - hours) * 60);
  const stopsLabel =
    pkg.flight.stops === 0 ? "Nonstop" : `${pkg.flight.stops} stop${pkg.flight.stops > 1 ? "s" : ""}`;

  const destinationImg = useImage(`${pkg.hotel.name} ${pkg.destination}`, "hotel-banner");
  const hotelImg = useImage(`${pkg.hotel.name} ${pkg.destination}`, "hotel");
  const { rating, count } = useRating(`${pkg.hotel.name} ${pkg.destination}`);

  return (
    <div
      className={`relative rounded-2xl border border-[var(--card-border)] bg-[var(--card)] ring-1 ${v.ring} transition hover:translate-y-[-2px] hover:shadow-xl hover:shadow-black/30 flex flex-col overflow-hidden`}
    >
      <div className={`absolute inset-x-0 top-0 h-px ${v.topBar} opacity-70 z-10`} aria-hidden />

      {/* Destination hero image */}
      <div className="relative w-full h-36 bg-[var(--card-border)] shrink-0">
        {destinationImg ? (
          <img
            src={destinationImg}
            alt={pkg.destination}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--card-border)] to-transparent animate-pulse" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-[var(--card)]/20 to-transparent" />
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
          <span
            className={`text-[10px] uppercase tracking-[0.14em] px-2 py-1 rounded-md border ${v.tagBg} ${v.tag} font-medium whitespace-nowrap backdrop-blur-sm`}
          >
            {pkg.label}
          </span>
          <div className="text-right">
            <div className="text-xl font-semibold tabular-nums leading-none drop-shadow">${pkg.totalPrice.toLocaleString()}</div>
            <div className="text-[11px] text-[var(--muted)] leading-none mt-0.5">total</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-5">
        {/* Flight */}
        <a
          href={`https://www.google.com/travel/flights?q=flights+from+${encodeURIComponent(pkg.flight.departureCity)}+to+${encodeURIComponent(pkg.flight.arrivalCity)}+on+${encodeURIComponent(parseTripDate(pkg.flight.departureTime, 7))}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Flight ↗</div>
            {pkg.flight.price && <div className="text-sm font-semibold tabular-nums">${pkg.flight.price.toLocaleString()}</div>}
          </div>
          <div className="text-sm font-medium group-hover:text-lagoon transition-colors mb-2">{pkg.flight.airline}</div>

          {/* Outbound */}
          <FlightLeg
            from={pkg.flight.departureCity}
            to={pkg.flight.arrivalCity}
            departs={pkg.flight.departureTime}
            arrives={pkg.flight.arrivalTime}
            duration={pkg.flight.durationHours}
            stops={pkg.flight.stops}
          />

          {/* Return */}
          {pkg.flight.returnDepartureTime && pkg.flight.returnArrivalTime && (
            <>
              <div className="border-t border-[var(--card-border)] my-2" />
              <FlightLeg
                from={pkg.flight.arrivalCity}
                to={pkg.flight.departureCity}
                departs={pkg.flight.returnDepartureTime}
                arrives={pkg.flight.returnArrivalTime}
                duration={pkg.flight.returnDurationHours}
                stops={pkg.flight.returnStops}
              />
            </>
          )}
        </a>

        {/* Hotel */}
        <div>
          <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] mb-1">Hotel</div>
          <a
            href={hotelUrl(pkg.hotel.name, pkg.destination, pkg.flight.arrivalTime, pkg.hotel.nights)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-3 items-start group"
          >
          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[var(--card-border)]">
              {hotelImg ? (
                <img
                  src={hotelImg}
                  alt={pkg.hotel.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 animate-pulse bg-[var(--card-border)]" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium leading-snug group-hover:text-lagoon transition-colors">{pkg.hotel.name} ↗</div>
              <div className="text-xs text-[var(--muted)] mt-0.5">{pkg.hotel.neighborhood}</div>
              <div className="text-xs text-[var(--muted)] mt-1 flex gap-2 tabular-nums flex-wrap items-center">
                {rating ? (
                  <>
                    <span className="text-[#EF9F27]">{"★".repeat(Math.round(rating))}<span className="text-[var(--muted)]/50">{"★".repeat(5 - Math.round(rating))}</span></span>
                    <span className="font-medium text-[var(--fg)]/80">{rating.toFixed(1)}</span>
                    <span className="text-[var(--muted)]/60">({count?.toLocaleString()})</span>
                  </>
                ) : (
                  <span>
                    {"★".repeat(Math.round(pkg.hotel.rating))}
                    <span className="text-[var(--muted)]/50">{"★".repeat(5 - Math.round(pkg.hotel.rating))}</span>
                  </span>
                )}
                <span>·</span>
                <span>{pkg.hotel.nights} nights</span>
                <span>·</span>
                <span>${pkg.hotel.pricePerNight}/night</span>
              </div>
            </div>
          </a>
        </div>

        {/* Car Rental */}
        {pkg.carRental && (
          <a
            href={carRentalUrl(pkg.destination, pkg.flight.departureTime, pkg.hotel.nights)}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div className="text-[10px] uppercase tracking-[0.16em] text-[var(--muted)] mb-1">Car Rental ↗</div>
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-medium group-hover:text-lagoon transition-colors">{pkg.carRental.company}</div>
              <div className="text-sm font-semibold tabular-nums">${pkg.carRental.totalCost.toLocaleString()}</div>
            </div>
            <div className="text-xs text-[var(--muted)] mt-0.5">{pkg.carRental.carType}</div>
            <div className="text-xs text-[var(--muted)] mt-1">${pkg.carRental.pricePerDay}/day</div>
          </a>
        )}

        <div className="text-xs leading-relaxed text-[var(--fg)]/85 border-t border-[var(--card-border)] pt-3">
          {pkg.tradeoff}
        </div>

        <div className="text-[10px] text-[var(--muted)]/70 mt-auto">AI-estimated prices — verify before booking</div>
      </div>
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
