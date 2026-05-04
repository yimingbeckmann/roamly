import { ScrollFade, ScrollHeading, ScrollStagger } from "@/components/scroll";

const FEATURES = [
  {
    title: "Streaming reasoning",
    body: "See the model think before it commits. No black-box answers — every recommendation comes with the why, in real time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path d="M3 12h3l3-9 6 18 3-9h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Three decisions, never fifty",
    body: "We refuse to drown you in options. Best, cheapest, fastest — three meaningfully different paths, every time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <rect x="3" y="4" width="5" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="9.5" y="4" width="5" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="4" width="5" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Refine in plain English",
    body: "\"Make the cheap one nonstop.\" \"Move the hotel closer to Shibuya.\" Iterate without restarting.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Tradeoff in one line",
    body: "Every card ends with the honest tradeoff: \"Saves $310 with a Seoul layover.\" No fluff, no upsell.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path d="M12 4v16M5 9l7-5 7 5M5 15l7 5 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Built for indecision",
    body: "If you've ever closed 12 tabs without booking, this is for you. Roamly does the comparing so you can do the going.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Honest sample data",
    body: "Demo packages are AI-generated, clearly marked. Real-time prices via Amadeus arrive in v1.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path d="M12 3l9 4-9 4-9-4 9-4zM3 11l9 4 9-4M3 15l9 4 9-4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16 section-divider">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <ScrollFade y={12} duration={0.6}>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-4">What you get</div>
          </ScrollFade>
          <ScrollHeading
            text={"The whole point of an AI planner\nis to actually plan."}
            mutedSecondLine
            charDelay={0.03}
            className="text-3xl md:text-5xl lg:text-6xl font-normal tracking-section leading-[1.05]"
          />
        </div>

        <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4" stagger={0.08}>
          {FEATURES.map((f, i) => {
            const tones = [
              { color: "#ef9f27", bg: "rgba(239, 159, 39, 0.12)", ring: "rgba(239, 159, 39, 0.3)", glow: "rgba(239, 159, 39, 0.35)" },
              { color: "#f47560", bg: "rgba(244, 117, 96, 0.12)", ring: "rgba(244, 117, 96, 0.3)", glow: "rgba(244, 117, 96, 0.35)" },
              { color: "#7c6ce0", bg: "rgba(124, 108, 224, 0.14)", ring: "rgba(124, 108, 224, 0.3)", glow: "rgba(124, 108, 224, 0.4)" },
            ];
            const t = tones[i % tones.length];
            return (
              <div
                key={f.title}
                className="feature-card relative rounded-2xl p-7 h-full overflow-hidden"
                style={
                  {
                    background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(8px)",
                    "--accent-soft": t.ring,
                    "--accent-glow": t.glow,
                  } as React.CSSProperties
                }
              >
                <div
                  className="feature-icon inline-flex items-center justify-center w-11 h-11 rounded-xl mb-5"
                  style={{ background: t.bg, color: t.color, boxShadow: `inset 0 0 0 1px ${t.ring}` }}
                >
                  {f.icon}
                </div>
                <div className="text-base md:text-lg font-normal tracking-tight mb-2">{f.title}</div>
                <div className="text-[13px] text-white/65 leading-relaxed">{f.body}</div>
              </div>
            );
          })}
        </ScrollStagger>
      </div>
    </section>
  );
}
