import { openai } from "@ai-sdk/openai";
import { streamText, tool } from "ai";
import { ShowPackagesSchema } from "@/lib/schema";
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
        description: "Display 3 trip packages (Best Overall, Cheapest, Fastest) as cards",
        parameters: ShowPackagesSchema,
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
