"use client";

import { useState } from "react";
import { ScrollFade } from "@/components/scroll";

const FAQS = [
  {
    q: "Are the prices real?",
    a: "Not yet — this demo generates plausible sample itineraries to validate the UX. Live pricing via Amadeus and Booking.com is on the v1 roadmap. Every card shows a 'Sample itinerary' disclaimer so you're not misled.",
  },
  {
    q: "Can I actually book through this?",
    a: "Not in the demo. Once we wire up real APIs, we'll add a one-click booking handoff to the airline and hotel sites. We won't take a commission on top — pricing stays transparent.",
  },
  {
    q: "Why only three options?",
    a: "Because users don't want options — they want decisions. Showing 30 flights and 50 hotels turns into hours of comparison. Three meaningfully different choices (best, cheapest, fastest) gets you to a decision in seconds.",
  },
  {
    q: "Do I need an account?",
    a: "No. Open the chat and start planning. We don't store your trips during the demo.",
  },
  {
    q: "What model is this?",
    a: "OpenAI's GPT-4o for the demo, with structured output to keep package data consistent. We'll plug in our own ranking engine in v1 so the choice between the three options reflects more than what an LLM thinks looks balanced.",
  },
  {
    q: "Can I refine the results?",
    a: "Yes. After the first three packages render, just keep typing: 'make the cheap one nonstop', 'swap the hotel for something near Shibuya', 'cut a day from the trip'. The chat updates the cards in place.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16 border-t border-white/5">
      <div className="max-w-3xl mx-auto">
        <div className="mb-14">
          <ScrollFade y={12} duration={0.6}>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-4">FAQ</div>
          </ScrollFade>
          <ScrollFade y={28} duration={0.9}>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-normal tracking-section leading-[1.05]">
              Common questions.
            </h2>
          </ScrollFade>
        </div>

        <ScrollFade y={32} duration={1}>
          <div className="liquid-glass rounded-2xl overflow-hidden divide-y divide-white/10">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={f.q}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="relative w-full text-left px-6 py-5 group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="text-base md:text-lg font-normal tracking-tight pt-0.5">{f.q}</div>
                    <div
                      className={`text-white/55 text-xl leading-none mt-1 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden
                    >
                      +
                    </div>
                  </div>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="text-sm text-white/70 leading-relaxed pr-10">{f.a}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}
