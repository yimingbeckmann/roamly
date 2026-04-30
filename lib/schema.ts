import { z } from "zod";

export const PackageSchema = z.object({
  label: z.enum(["Best Overall", "Cheapest", "Fastest"]),
  totalPrice: z.number().describe("Total trip cost in USD, flight + hotel"),
  currency: z.string().default("USD"),
  destination: z.string(),
  flight: z.object({
    airline: z.string(),
    price: z.number().describe("Round-trip flight cost in USD"),
    departureCity: z.string(),
    arrivalCity: z.string(),
    departureLat: z.number().describe("Departure airport latitude in decimal degrees"),
    departureLng: z.number().describe("Departure airport longitude in decimal degrees"),
    arrivalLat: z.number().describe("Arrival airport latitude in decimal degrees"),
    arrivalLng: z.number().describe("Arrival airport longitude in decimal degrees"),
    departureTime: z.string().describe("e.g. '8:45 AM, Jun 10'"),
    arrivalTime: z.string().describe("e.g. '2:20 PM, Jun 11'"),
    durationHours: z.number(),
    stops: z.number().int().min(0),
  }),
  hotel: z.object({
    name: z.string(),
    rating: z.number().min(0).max(5),
    nights: z.number().int().min(1),
    pricePerNight: z.number(),
    neighborhood: z.string(),
  }),
  tradeoff: z.string().describe("One concise line on why this option vs the others"),
});

export type Package = z.infer<typeof PackageSchema>;

export const ShowPackagesSchema = z.object({
  packages: z.array(PackageSchema).length(3).describe("Exactly 3 packages: Best Overall, Cheapest, Fastest"),
});

export type ShowPackagesInput = z.infer<typeof ShowPackagesSchema>;
