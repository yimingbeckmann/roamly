import { openai } from "@ai-sdk/openai";
import { streamText, tool } from "ai";
import {
  ShowPackagesSchema,
  ShowDestinationsSchema,
  ShowActivitiesSchema,
  BuildItinerarySchema,
  CompareTransportSchema,
  LiveResearchSchema,
} from "@/lib/schema";
import { SYSTEM_PROMPT } from "@/lib/prompt";
import { liveResearch } from "@/lib/research";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o"),
    system: SYSTEM_PROMPT,
    messages,
    tools: {
      showPackages: tool({
        description:
          "Display 3 flight+hotel bundles (Best Overall, Cheapest, Fastest) as cards. Use when destination + dates/budget are known.",
        parameters: ShowPackagesSchema,
        execute: async (args) => ({
          rendered: "showPackages",
          count: args.packages.length,
          labels: args.packages.map((p) => p.label),
        }),
      }),
      showDestinations: tool({
        description:
          "Display 4-6 destination cards with image, vibe, pros/cons. Use when the user is undecided about where to go.",
        parameters: ShowDestinationsSchema,
        execute: async (args) => ({
          rendered: "showDestinations",
          count: args.destinations.length,
          names: args.destinations.map((d) => d.name),
        }),
      }),
      showActivities: tool({
        description:
          "Display 6-9 things-to-do cards with category, duration, and cost. Use after destination is locked, when user wants to know what to do.",
        parameters: ShowActivitiesSchema,
        execute: async (args) => ({
          rendered: "showActivities",
          destination: args.destination,
          count: args.activities.length,
        }),
      }),
      buildItinerary: tool({
        description:
          "Display a day-by-day itinerary timeline. Use when user wants a structured plan for their trip.",
        parameters: BuildItinerarySchema,
        execute: async (args) => ({
          rendered: "buildItinerary",
          destination: args.destination,
          totalDays: args.totalDays,
        }),
      }),
      compareTransport: tool({
        description:
          "Display a comparison of transport modes (walking / transit / Uber / rental / etc) with avg daily cost, pros/cons, and a default recommendation. Use when user asks how to get around the destination.",
        parameters: CompareTransportSchema,
        execute: async (args) => ({
          rendered: "compareTransport",
          destination: args.destination,
          modes: args.modes.map((m) => m.mode),
        }),
      }),
      liveResearch: tool({
        description:
          "Look up CURRENT prices, weather, schedules, or other live travel info via Google Search (Gemini grounded). Use when the user asks about real-time data: 'what's the actual price', 'current weather', 'live availability', 'is it open', 'real flight prices'. NOT for general planning — only when the user explicitly wants current real-world data.",
        parameters: LiveResearchSchema,
        execute: async ({ question, context }) => liveResearch(question, context),
      }),
    },
    maxSteps: 3,
  });

  return result.toDataStreamResponse({
    getErrorMessage: (error) => {
      console.error("[/api/chat] error:", error);
      if (error instanceof Error) return error.message;
      return String(error);
    },
  });
}
