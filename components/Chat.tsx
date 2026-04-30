"use client";

import { useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import Link from "next/link";
import { MessageBubble } from "./MessageBubble";
import { PackageRow } from "./PackageCard";
import { Logo } from "./Logo";
import { DestinationGrid } from "./cards/DestinationCard";
import { ActivityGrid } from "./cards/ActivityCard";
import { ItineraryView } from "./cards/ItineraryCard";
import { TransportComparison } from "./cards/TransportCard";
import { LiveSearchCard } from "./cards/LiveSearchCard";
import type {
  ShowPackagesInput,
  ShowDestinationsInput,
  ShowActivitiesInput,
  BuildItineraryInput,
  CompareTransportInput,
  LiveResearchResult,
  Destination,
  Activity,
} from "@/lib/schema";

const EXAMPLES = [
  "Somewhere warm in March, ~$1500",
  "Tokyo June 10-15, $1200, prefer nonstop",
  "What can I do in Lisbon for 4 days?",
  "Best way to get around Bangkok",
  "What are real flight prices SFO to Tokyo June 10?",
];

function ChatInner() {
  const searchParams = useSearchParams();
  const presetPrompt = searchParams.get("prompt");
  const autoSubmittedRef = useRef(false);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const { messages, input, handleInputChange, handleSubmit, status, setInput, error, append } = useChat({
    api: `${basePath}/api/chat`,
  });

  useEffect(() => {
    if (presetPrompt && !autoSubmittedRef.current && messages.length === 0) {
      autoSubmittedRef.current = true;
      append({ role: "user", content: presetPrompt });
    }
  }, [presetPrompt, messages.length, append]);

  const isLoading = status === "submitted" || status === "streaming";
  const showEmpty = messages.length === 0 && !isLoading;

  const pickDestination = (d: Destination) => {
    append({
      role: "user",
      content: `Let's go with ${d.name}. Show me flight + hotel packages and a day-by-day itinerary.`,
    });
  };

  const addActivity = (a: Activity) => {
    append({
      role: "user",
      content: `Add "${a.name}" to my plan.`,
    });
  };

  return (
    <div className="flex flex-col h-[100dvh]">
      <header className="border-b border-[var(--card-border)] px-4 md:px-6 py-3.5 bg-[var(--bg)]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Logo />
          </Link>
          <a
            href="https://mingllm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
          >
            demo · made by MingLLM
          </a>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
          {showEmpty && (
            <div className="flex flex-col items-center text-center py-20">
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
                Where to next?
              </h1>
              <p className="text-sm text-[var(--muted)] mb-8 max-w-md">
                Tell me a destination, dates, budget — or just a vibe. I&apos;ll surface real decisions, not endless lists.
              </p>
              <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    onClick={() => setInput(ex)}
                    className="text-xs px-3 py-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)]/80 hover:border-lagoon/50 hover:text-[var(--fg)] transition"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id}>
              {m.role === "user" ? (
                <MessageBubble role="user">{m.content}</MessageBubble>
              ) : (
                <div>
                  {m.parts?.map((part, idx) => {
                    if (part.type === "text") {
                      return (
                        <MessageBubble key={idx} role="assistant">
                          {part.text}
                        </MessageBubble>
                      );
                    }
                    if (part.type === "tool-invocation") {
                      const inv = part.toolInvocation;
                      const args = inv.args as Record<string, unknown> | undefined;

                      if (inv.toolName === "showPackages") {
                        const a = args as Partial<ShowPackagesInput> | undefined;
                        if (a?.packages && a.packages.length > 0) {
                          return <PackageRow key={idx} packages={a.packages as ShowPackagesInput["packages"]} />;
                        }
                        return <ToolPlaceholder key={idx} label="Composing packages…" />;
                      }

                      if (inv.toolName === "showDestinations") {
                        const a = args as Partial<ShowDestinationsInput> | undefined;
                        if (a?.destinations && a.destinations.length > 0) {
                          return <DestinationGrid key={idx} data={a as ShowDestinationsInput} onPick={pickDestination} />;
                        }
                        return <ToolPlaceholder key={idx} label="Picking destinations…" />;
                      }

                      if (inv.toolName === "showActivities") {
                        const a = args as Partial<ShowActivitiesInput> | undefined;
                        if (a?.activities && a.activities.length > 0 && a.destination) {
                          return <ActivityGrid key={idx} data={a as ShowActivitiesInput} onAdd={addActivity} />;
                        }
                        return <ToolPlaceholder key={idx} label="Finding things to do…" />;
                      }

                      if (inv.toolName === "buildItinerary") {
                        const a = args as Partial<BuildItineraryInput> | undefined;
                        if (a?.days && a.days.length > 0 && a.destination) {
                          return <ItineraryView key={idx} data={a as BuildItineraryInput} />;
                        }
                        return <ToolPlaceholder key={idx} label="Building your itinerary…" />;
                      }

                      if (inv.toolName === "compareTransport") {
                        const a = args as Partial<CompareTransportInput> | undefined;
                        if (a?.modes && a.modes.length > 0 && a.destination) {
                          return <TransportComparison key={idx} data={a as CompareTransportInput} />;
                        }
                        return <ToolPlaceholder key={idx} label="Comparing transport…" />;
                      }

                      if (inv.toolName === "liveResearch") {
                        if (inv.state === "result" && inv.result) {
                          return <LiveSearchCard key={idx} data={inv.result as LiveResearchResult} />;
                        }
                        const q = (args as { question?: string } | undefined)?.question;
                        return (
                          <ToolPlaceholder
                            key={idx}
                            label={q ? `Searching live: ${q}…` : "Searching live…"}
                          />
                        );
                      }

                      return null;
                    }
                    return null;
                  })}
                  {/* Fallback for older message shape without parts */}
                  {!m.parts && m.content && (
                    <MessageBubble role="assistant">{m.content}</MessageBubble>
                  )}
                </div>
              )}
            </div>
          ))}

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="text-xs text-[var(--muted)] my-3 italic px-1">Thinking…</div>
          )}

          {error && (
            <div className="text-xs text-red-400 my-3 px-1 border border-red-400/30 bg-red-400/5 rounded-md p-3">
              Something went wrong: {error.message}
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-[var(--card-border)] px-4 md:px-6 py-4 bg-[var(--bg)]"
      >
        <div className="max-w-6xl mx-auto flex gap-2">
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Where to? Or just a vibe…"
            className="flex-1 bg-[var(--card)] border border-[var(--card-border)] rounded-xl px-4 py-3 text-sm placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--fg)]/30"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-5 py-3 rounded-xl bg-sunset text-midnight text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 transition shadow-[0_0_24px_-8px_var(--sunset)]"
          >
            Plan
          </button>
        </div>
      </form>
    </div>
  );
}

function ToolPlaceholder({ label }: { label: string }) {
  return <div className="text-xs text-[var(--muted)] my-2 italic px-1">{label}</div>;
}

export function Chat() {
  return (
    <Suspense fallback={<div className="h-[100dvh]" />}>
      <ChatInner />
    </Suspense>
  );
}
