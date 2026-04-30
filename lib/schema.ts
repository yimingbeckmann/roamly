import { z } from "zod";

// =============================================================
// showPackages — flight + hotel bundles (existing)
// =============================================================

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
    returnDepartureTime: z.string().optional().describe("Return leg departure, e.g. '6:00 PM, Jun 15'"),
    returnArrivalTime: z.string().optional().describe("Return leg arrival, e.g. '10:30 AM, Jun 16'"),
    returnDurationHours: z.number().optional(),
    returnStops: z.number().int().min(0).optional(),
  }),
  hotel: z.object({
    name: z.string(),
    rating: z.number().min(0).max(5),
    nights: z.number().int().min(1),
    pricePerNight: z.number(),
    neighborhood: z.string(),
  }),
  carRental: z.object({
    company: z.string().describe("e.g. Hertz, Enterprise, Budget"),
    carType: z.string().describe("e.g. Economy, Midsize, SUV, Convertible"),
    pricePerDay: z.number(),
    totalCost: z.number().describe("Total rental cost for the trip duration"),
  }),
  tradeoff: z.string().describe("One concise line on why this option vs the others"),
});
export type Package = z.infer<typeof PackageSchema>;

export const ShowPackagesSchema = z.object({
  packages: z.array(PackageSchema).length(3).describe("Exactly 3 packages: Best Overall, Cheapest, Fastest"),
});
export type ShowPackagesInput = z.infer<typeof ShowPackagesSchema>;

// =============================================================
// showDestinations — when user doesn't know where to go
// =============================================================

export const DestinationSchema = z.object({
  name: z.string().describe("e.g. 'Lisbon, Portugal'"),
  vibe: z.string().describe("Short tag, e.g. 'Beach + Cultural', 'City Break', 'Adventure', 'Foodie'"),
  hookLine: z.string().describe("One sentence — why this place fits the user's stated vibe"),
  pros: z.array(z.string()).min(2).max(4).describe("3-4 short pros (e.g. 'Cheap eats', 'Walkable')"),
  cons: z.array(z.string()).min(1).max(2).describe("1-2 honest cons"),
  bestMonths: z.string().describe("e.g. 'April-June, September'"),
  estimatedBudgetMinUsd: z.number().describe("Low end of total trip budget (USD) for ~5 days, 1 person"),
  estimatedBudgetMaxUsd: z.number().describe("High end of total trip budget (USD) for ~5 days, 1 person"),
  imageQuery: z.string().describe("Wikipedia-friendly query for hero image, e.g. 'Lisbon Portugal'"),
  lat: z.number(),
  lng: z.number(),
});
export type Destination = z.infer<typeof DestinationSchema>;

export const ShowDestinationsSchema = z.object({
  intro: z.string().describe("One-line framing of the picks"),
  destinations: z.array(DestinationSchema).min(4).max(6).describe("4-6 distinct destinations spanning different vibes"),
});
export type ShowDestinationsInput = z.infer<typeof ShowDestinationsSchema>;

// =============================================================
// showActivities — what to do at the destination
// =============================================================

export const ActivitySchema = z.object({
  name: z.string(),
  description: z.string().describe("1-2 sentences: what it is + why a visitor would go"),
  category: z.enum(["Food", "Culture", "Outdoor", "Nightlife", "Shopping", "Wellness", "Family", "Adventure", "Unique"]),
  durationHours: z.number().describe("Approx time needed"),
  costTier: z.enum(["free", "$", "$$", "$$$"]),
  bestTimeOfDay: z.enum(["Morning", "Afternoon", "Evening", "Anytime"]),
  neighborhood: z.string().optional(),
  imageQuery: z.string().describe("Image search query"),
});
export type Activity = z.infer<typeof ActivitySchema>;

export const ShowActivitiesSchema = z.object({
  destination: z.string(),
  activities: z.array(ActivitySchema).min(6).max(9).describe("6-9 distinct activities across categories"),
});
export type ShowActivitiesInput = z.infer<typeof ShowActivitiesSchema>;

// =============================================================
// buildItinerary — day-by-day plan
// =============================================================

export const ItineraryBlockSchema = z.object({
  title: z.string(),
  description: z.string().describe("1-2 sentences"),
  durationHours: z.number().optional(),
  imageQuery: z
    .string()
    .optional()
    .describe("Wikipedia-friendly search query for a thumbnail image, e.g. 'Wat Pho Bangkok'"),
  tip: z.string().optional().describe("Optional traveler tip — 1 line"),
});
export type ItineraryBlock = z.infer<typeof ItineraryBlockSchema>;

export const ItineraryDaySchema = z.object({
  dayNumber: z.number().int().min(1),
  date: z.string().optional().describe("e.g. 'Jun 10, Mon'"),
  theme: z.string().describe("Short day theme, e.g. 'Cultural intro' or 'Beach day'"),
  vibeImageQuery: z
    .string()
    .optional()
    .describe(
      "Wikipedia-friendly query for a hero image that captures the day's vibe (e.g. 'Wat Pho Bangkok', 'Lisbon trams', 'Tokyo neon Shinjuku'). Falls back to theme + destination."
    ),
  morning: ItineraryBlockSchema.optional(),
  afternoon: ItineraryBlockSchema.optional(),
  evening: ItineraryBlockSchema.optional(),
});
export type ItineraryDay = z.infer<typeof ItineraryDaySchema>;

export const BuildItinerarySchema = z.object({
  destination: z.string(),
  totalDays: z.number().int().min(1).max(14),
  summary: z.string().describe("1-line trip overview"),
  days: z.array(ItineraryDaySchema),
});
export type BuildItineraryInput = z.infer<typeof BuildItinerarySchema>;

// =============================================================
// compareTransport — getting around the destination
// =============================================================

export const TransportModeSchema = z.object({
  mode: z.enum(["Walking", "Public Transit", "Taxi", "Uber/Lyft", "Rental Car", "Bike Share", "Train", "Subway", "Tram", "Scooter"]),
  avgCostPerDayUsd: z.number().describe("Average daily spend in USD if you rely mainly on this mode"),
  costPerShortTripUsd: z.number().optional().describe("Typical cost for one 15-20 min trip"),
  imageQuery: z
    .string()
    .describe("Wikipedia-friendly query for a hero image, e.g. 'BTS Skytrain Bangkok', 'Bangkok pink taxi', 'tuk tuk Bangkok', 'Bangkok rental car'"),
  pros: z.array(z.string()).min(1).max(3),
  cons: z.array(z.string()).min(1).max(3),
  bestFor: z.string().describe("One line: when to default to this"),
});
export type TransportMode = z.infer<typeof TransportModeSchema>;

export const CompareTransportSchema = z.object({
  destination: z.string(),
  modes: z.array(TransportModeSchema).min(3).max(6).describe("3-6 transport modes ordered most-to-least recommended"),
  recommendation: z.string().describe("1-line: which mode to default to and why"),
});
export type CompareTransportInput = z.infer<typeof CompareTransportSchema>;

// =============================================================
// liveResearch — Gemini-with-search for current/real-time info
// =============================================================

export const LiveResearchSchema = z.object({
  question: z
    .string()
    .describe(
      "Specific question to research live via Google Search, e.g. 'Current SFO to Tokyo flight prices for June 2026' or 'Best month to visit Iceland 2026 weather'"
    ),
  context: z.string().optional().describe("Optional context from the conversation to scope the search"),
});
export type LiveResearchInput = z.infer<typeof LiveResearchSchema>;

export const LiveResearchResultSchema = z.object({
  question: z.string(),
  answer: z.string(),
  sources: z.array(
    z.object({
      title: z.string().optional(),
      url: z.string(),
    })
  ),
});
export type LiveResearchResult = z.infer<typeof LiveResearchResultSchema>;
