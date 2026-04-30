import { openai } from "@ai-sdk/openai";
import { streamText, tool } from "ai";
import {
  ShowPackagesSchema,
  ShowDestinationsSchema,
  ShowActivitiesSchema,
  BuildItinerarySchema,
  CompareTransportSchema,
} from "@/lib/schema";
import { SYSTEM_PROMPT } from "@/lib/prompt";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o"),
    system: SYSTEM_PROMPT,
    messages,
    tools: {
      showPackages: tool({
        description: "Display 3 flight+hotel bundles (Best Overall, Cheapest, Fastest) as cards. Use when destination + dates/budget are known.",
        parameters: ShowPackagesSchema,
      }),
      showDestinations: tool({
        description: "Display 4-6 destination cards with image, vibe, pros/cons. Use when the user is undecided about where to go.",
        parameters: ShowDestinationsSchema,
      }),
      showActivities: tool({
        description: "Display 6-9 things-to-do cards with category, duration, and cost. Use after destination is locked, when user wants to know what to do.",
        parameters: ShowActivitiesSchema,
      }),
      buildItinerary: tool({
        description: "Display a day-by-day itinerary timeline. Use when user wants a structured plan for their trip.",
        parameters: BuildItinerarySchema,
      }),
      compareTransport: tool({
        description: "Display a comparison of transport modes (walking / transit / Uber / rental / etc) with avg daily cost, pros/cons, and a default recommendation. Use when user asks how to get around the destination.",
        parameters: CompareTransportSchema,
      }),
    },
  });

  return result.toDataStreamResponse({
    getErrorMessage: (error) => {
      console.error("[/api/chat] error:", error);
      if (error instanceof Error) return error.message;
      return String(error);
    },
  });
}
