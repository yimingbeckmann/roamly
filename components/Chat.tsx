"use client";

import { useEffect, useRef, Suspense, type KeyboardEvent } from "react";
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
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [input]);

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && input.trim()) {
        handleSubmit();
      }
    }
  };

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
    <div className="flex flex-col h-[100dvh] relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(900px 600px at 85% 0%, rgba(239,159,39,0.08), transparent 60%), radial-gradient(700px 500px at 0% 100%, rgba(124,108,224,0.07), transparent 65%)",
        }}
      />
      <header className="relative z-10 border-b border-white/[0.06] px-4 md:px-6 py-3.5 bg-[var(--bg)]/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center group">
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            {messages.length > 0 && (
              <button
                onClick={() => window.location.reload()}
                className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)] hover:text-[var(--fg)] transition-colors flex items-center gap-1.5"
                title="Start a new conversation"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                New
              </button>
            )}
            <a
              href="https://mingllm.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
            >
              demo · made by MingLLM
            </a>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto relative z-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
          {showEmpty && (
            <div className="flex flex-col items-center text-center py-20">
              <div
                className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] uppercase mb-6 px-3 py-1.5 rounded-full"
                style={{
                  background: "rgba(239, 159, 39, 0.10)",
                  color: "#ef9f27",
                  boxShadow: "inset 0 0 0 1px rgba(239, 159, 39, 0.25)",
                }}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: "#ef9f27", boxShadow: "0 0 8px #ef9f27" }}
                />
                AI Travel Planner
              </div>
              <h1 className="text-4xl md:text-5xl font-normal tracking-tight mb-4 leading-[1.05]">
                Where to next?
              </h1>
              <p className="text-sm md:text-base text-[var(--muted)] mb-10 max-w-md leading-relaxed">
                Tell me a destination, dates, budget — or just a vibe. I&apos;ll surface real decisions, not endless lists.
              </p>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] mb-3 font-semibold">
                Try one of these
              </div>
              <div className="flex flex-wrap gap-2 justify-center max-w-2xl">
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    onClick={() => setInput(ex)}
                    className="example-chip text-xs px-3.5 py-2 rounded-full border text-[var(--fg)]/75 transition-all"
                    style={{
                      background: "rgba(255,255,255,0.025)",
                      borderColor: "rgba(255,255,255,0.08)",
                    }}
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
            <ThinkingIndicator />
          )}

          {!isLoading && messages.length > 0 && messages[messages.length - 1]?.role === "assistant" && (
            <SuggestedFollowups
              lastMessage={messages[messages.length - 1]}
              onPick={(prompt) => append({ role: "user", content: prompt })}
            />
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
        className="relative z-10 border-t border-white/[0.06] px-4 md:px-6 py-4 bg-[var(--bg)]/70 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto">
          <div
            className="relative rounded-2xl border border-[var(--card-border)] bg-[var(--card)] focus-within:border-sunset/50 focus-within:shadow-[0_0_0_3px_rgba(239,159,39,0.12)] transition-all"
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={onKeyDown}
              rows={1}
              placeholder="Where to? Or just a vibe… (Shift+Enter for newline)"
              className="w-full resize-none bg-transparent rounded-2xl px-4 pt-3.5 pb-12 text-sm placeholder:text-[var(--muted)] focus:outline-none leading-relaxed max-h-[200px]"
              disabled={isLoading}
            />
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
              <div className="text-[11px] text-[var(--muted)] px-2 pointer-events-auto select-none">
                {isLoading ? (
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-sunset animate-pulse" />
                    Thinking…
                  </span>
                ) : (
                  <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono">↵</kbd> to send</span>
                )}
              </div>
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send"
                className="pointer-events-auto inline-flex items-center justify-center size-9 rounded-xl bg-sunset text-midnight font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-95 transition shadow-[0_0_24px_-8px_var(--sunset)]"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-4">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

function ToolPlaceholder({ label }: { label: string }) {
  return <div className="text-xs text-[var(--muted)] my-2 italic px-1">{label}</div>;
}

interface MessagePart {
  type: string;
  toolInvocation?: { toolName?: string };
}

interface MessageLike {
  parts?: MessagePart[];
}

function getFollowupsForMessage(m: MessageLike): string[] {
  const tools = (m.parts ?? [])
    .filter((p) => p.type === "tool-invocation")
    .map((p) => p.toolInvocation?.toolName)
    .filter(Boolean) as string[];

  if (tools.includes("showPackages")) {
    return [
      "Make the cheap one nonstop",
      "Move the hotel closer to the center",
      "Cut a day from the trip",
      "Show me the day-by-day itinerary",
    ];
  }
  if (tools.includes("showDestinations")) {
    return [
      "Build an itinerary for the first one",
      "Find activities in the cheapest pick",
      "Compare flight prices",
    ];
  }
  if (tools.includes("showActivities")) {
    return [
      "Build a day-by-day itinerary with these",
      "Cheaper alternatives?",
      "What's nearby?",
    ];
  }
  if (tools.includes("buildItinerary")) {
    return [
      "Show me flight + hotel packages",
      "Add a free day",
      "Make day 2 less packed",
    ];
  }
  if (tools.includes("compareTransport")) {
    return [
      "Plan an itinerary using the cheapest option",
      "What if I add a stopover?",
    ];
  }
  if (tools.includes("liveResearch")) {
    return [
      "Plan a trip with these prices",
      "What's the cheapest week to fly?",
    ];
  }
  return [];
}

function SuggestedFollowups({
  lastMessage,
  onPick,
}: {
  lastMessage: MessageLike;
  onPick: (prompt: string) => void;
}) {
  const followups = getFollowupsForMessage(lastMessage);
  if (followups.length === 0) return null;
  return (
    <div className="my-5 max-w-3xl">
      <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--muted)] mb-2.5 font-semibold flex items-center gap-2">
        <span className="size-1 rounded-full bg-sunset" />
        Refine
      </div>
      <div className="flex flex-wrap gap-2">
        {followups.map((f) => (
          <button key={f} className="followup-chip" onClick={() => onPick(f)}>
            {f}
            <span className="opacity-50">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div className="my-4 px-1 flex items-center gap-2.5">
      <div
        className="thinking-pill inline-flex items-center gap-3 rounded-full pl-3 pr-4 py-2"
        style={{
          background:
            "linear-gradient(135deg, rgba(239,159,39,0.10) 0%, rgba(124,108,224,0.10) 100%)",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        <span className="relative inline-flex">
          <span
            className="size-2 rounded-full"
            style={{
              background: "#ef9f27",
              boxShadow: "0 0 10px rgba(239,159,39,0.7)",
            }}
          />
          <span
            className="absolute inset-0 size-2 rounded-full animate-ping"
            style={{ background: "rgba(239,159,39,0.6)" }}
          />
        </span>

        <span
          className="text-[12px] font-medium tracking-wide thinking-shimmer-text"
        >
          Thinking
        </span>

        <span className="inline-flex items-center gap-1">
          <span className="thinking-dot" style={{ animationDelay: "0ms" }} />
          <span className="thinking-dot" style={{ animationDelay: "180ms" }} />
          <span className="thinking-dot" style={{ animationDelay: "360ms" }} />
        </span>
      </div>
    </div>
  );
}

export function Chat() {
  return (
    <Suspense fallback={<div className="h-[100dvh]" />}>
      <ChatInner />
    </Suspense>
  );
}
