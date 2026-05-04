import { ScrollFade, ScrollHeading } from "@/components/scroll";

const STEPS = [
  {
    n: "01",
    title: "Tell us where",
    body: "Type a destination, dates, or just a vibe. \"Beach trip from NYC, around $900\" works fine.",
    accent: "#ef9f27",
    accentSoft: "rgba(239, 159, 39, 0.35)",
    glow: "rgba(239, 159, 39, 0.18)",
    glowStrong: "rgba(239, 159, 39, 0.32)",
  },
  {
    n: "02",
    title: "Watch it think",
    body: "The model reasons through your constraints in plain text — weather, layovers, neighborhoods — before it commits.",
    accent: "#f47560",
    accentSoft: "rgba(244, 117, 96, 0.35)",
    glow: "rgba(244, 117, 96, 0.18)",
    glowStrong: "rgba(244, 117, 96, 0.32)",
  },
  {
    n: "03",
    title: "Pick from three",
    body: "Best, Cheapest, Fastest. Each card spells out what you give up and what you get. No more 47-tab comparisons.",
    accent: "#7c6ce0",
    accentSoft: "rgba(124, 108, 224, 0.35)",
    glow: "rgba(124, 108, 224, 0.20)",
    glowStrong: "rgba(124, 108, 224, 0.36)",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-20">
          <ScrollFade y={12} duration={0.6}>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-4">How it works</div>
          </ScrollFade>
          <ScrollHeading
            text={"Three steps.\nDone in under a minute."}
            mutedSecondLine
            className="text-3xl md:text-5xl lg:text-6xl font-normal tracking-section leading-[1.05]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {STEPS.map((s, i) => (
            <ScrollFade key={s.n} y={20} duration={0.5} delay={i * 0.07} className="h-full">
              <div
                className="hiw-card relative rounded-2xl p-8 md:p-9 overflow-hidden backdrop-blur-md group h-full transition-all duration-500 ease-out hover:-translate-y-2"
                style={
                  {
                    background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06), 0 30px 60px -40px ${s.glow}`,
                    "--accent": s.accent,
                    "--accent-soft": s.accentSoft,
                    "--glow": s.glow,
                    "--glow-strong": s.glowStrong,
                  } as React.CSSProperties
                }
              >
                <div
                  className="absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700 blur-3xl"
                  style={{ background: s.glowStrong }}
                />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <span
                      className="text-[11px] tracking-[0.22em] uppercase font-semibold transition-transform duration-500 group-hover:translate-x-1"
                      style={{ color: s.accent }}
                    >
                      {s.n}
                    </span>
                    <span
                      className="h-px flex-1 transition-all duration-500"
                      style={{ background: `linear-gradient(to right, ${s.accent}, transparent)` }}
                    />
                  </div>
                  <div className="text-xl font-normal tracking-tight mb-3 text-white">{s.title}</div>
                  <div className="text-sm text-white/55 group-hover:text-white/80 leading-relaxed transition-colors duration-500">
                    {s.body}
                  </div>
                </div>
              </div>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}
