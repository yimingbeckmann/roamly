import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import type { LiveResearchResult } from "./schema";

interface GroundingSupport {
  groundingChunkIndices?: number[];
}

interface GroundingChunk {
  web?: { uri?: string; title?: string };
}

interface GroundingMetadata {
  groundingChunks?: GroundingChunk[];
  groundingSupports?: GroundingSupport[];
  webSearchQueries?: string[];
}

interface ProviderMetadata {
  google?: {
    groundingMetadata?: GroundingMetadata;
  };
}

const SYSTEM = `You are a travel data researcher. Use Google Search to find CURRENT prices, schedules, weather, and travel info. Be concise: answer in 2-4 sentences with concrete numbers, dates, or facts. Do not use markdown formatting (no **, ###, *). Plain prose only.`;

export async function liveResearch(question: string, context?: string): Promise<LiveResearchResult> {
  const prompt = context ? `Context: ${context}\n\nQuestion: ${question}` : question;

  try {
    const result = await generateText({
      model: google("gemini-2.5-flash", { useSearchGrounding: true }),
      system: SYSTEM,
      prompt,
    });

    const meta = (result.experimental_providerMetadata ?? result.providerMetadata) as ProviderMetadata | undefined;
    const grounding = meta?.google?.groundingMetadata;
    const chunks = grounding?.groundingChunks ?? [];
    const sources = chunks
      .map((c) => ({
        title: c.web?.title,
        url: c.web?.uri,
      }))
      .filter((s): s is { title: string | undefined; url: string } => Boolean(s.url));

    return {
      question,
      answer: result.text || "(no answer returned)",
      sources,
    };
  } catch (err) {
    return {
      question,
      answer:
        err instanceof Error
          ? `Live search failed: ${err.message}`
          : "Live search failed",
      sources: [],
    };
  }
}
