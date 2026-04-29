import { ScrollFade, ScrollHeading, ScrollStagger } from "@/components/scroll";

const STEPS = [
  {
    n: "01",
    title: "Tell us where",
    body: "Type a destination, dates, or just a vibe. \"Beach trip from NYC, around $900\" works fine.",
    accent: "text-lagoon",
    bar: "bg-lagoon",
  },
  {
    n: "02",
    title: "Watch it think",
    body: "The model reasons through your constraints in plain text — weather, layovers, neighborhoods — before it commits.",
    accent: "text-seafoam",
    bar: "bg-seafoam",
  },
  {
    n: "03",
    title: "Pick from three",
    body: "Best, Cheapest, Fastest. Each card spells out what you give up and what you get. No more 47-tab comparisons.",
    accent: "text-sand",
    bar: "bg-sand",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <ScrollFade y={12} duration={0.6}>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-4">How it works</div>
          </ScrollFade>
          <ScrollHeading
            text={"Three steps.\nDone in under a minute."}
            mutedSecondLine
            className="text-3xl md:text-5xl lg:text-6xl font-normal tracking-section leading-[1.05]"
          />
        </div>

        <ScrollStagger className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6" stagger={0.12}>
          {STEPS.map((s) => (
            <div key={s.n} className="liquid-glass rounded-2xl p-7 h-full relative">
              <div className={`absolute -top-px left-7 right-7 h-px ${s.bar} opacity-70`} />
              <div className={`text-3xl font-mono ${s.accent} mb-6`}>{s.n}</div>
              <div className="text-xl font-normal tracking-tight mb-2">{s.title}</div>
              <div className="text-sm text-white/65 leading-relaxed">{s.body}</div>
            </div>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
