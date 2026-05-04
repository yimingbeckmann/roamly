import Link from "next/link";
import { VideoBg } from "@/components/VideoBg";
import { ambientVideos } from "@/lib/videos";
import { ScrollFade, ScrollHeading, ScrollStagger } from "@/components/scroll";

const EXAMPLES = [
  {
    prompt: "Tokyo June 10–15, $1200, prefer nonstop",
    tag: "City break",
    outcome: "→ 3 packages from $867 · nonstop options included",
  },
  {
    prompt: "Beach trip from NYC, 4 days, around $900",
    tag: "Quick getaway",
    outcome: "→ Caribbean & Florida picks · all under $920 all-in",
  },
  {
    prompt: "Cheap weekend in Lisbon from London",
    tag: "Eurotrip",
    outcome: "→ From $214 · 2-night stays w/ hotel near Bairro Alto",
  },
  {
    prompt: "Anniversary in Kyoto, 5 nights, splurge ok",
    tag: "Luxury",
    outcome: "→ 4★+ ryokans curated · onsen & kaiseki included",
  },
  {
    prompt: "Solo work trip to Mexico City, mid-July",
    tag: "Workation",
    outcome: "→ Roma Norte stays · WFH-friendly with fast wifi",
  },
  {
    prompt: "Family of 4 to Iceland, Aug 1 week, under $6k",
    tag: "Family",
    outcome: "→ Ring Road itinerary · 7 days, 2 rooms, under $5,840",
  },
];

export function Examples() {
  return (
    <section id="examples" className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16 section-divider">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <ScrollFade y={12} duration={0.6}>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-4">Examples</div>
          </ScrollFade>
          <ScrollHeading
            text={"Try any of these.\nOr invent your own."}
            mutedSecondLine
            className="text-3xl md:text-5xl lg:text-6xl font-normal tracking-section leading-[1.05]"
          />
        </div>

        <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4" stagger={0.09}>
          {EXAMPLES.map((e, i) => (
            <Link
              key={e.prompt}
              href={`/chat?prompt=${encodeURIComponent(e.prompt)}`}
              className="example-card group relative block aspect-[5/4] rounded-2xl overflow-hidden border border-white/15"
            >
              <VideoBg
                src={ambientVideos[i % ambientVideos.length]}
                overlayClassName="bg-gradient-to-t from-black/85 via-black/55 to-black/30 group-hover:from-black/75 group-hover:via-black/45 transition-all duration-500"
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="liquid-glass rounded-full inline-flex self-start px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-sunset border border-white/15">
                  {e.tag}
                </div>
                <div>
                  <div className="text-base md:text-lg leading-snug text-white/95 mb-3 font-light">
                    "{e.prompt}"
                  </div>
                  <div
                    className="text-[12px] leading-snug mb-4 pl-3 border-l-2"
                    style={{ borderColor: "rgba(239, 159, 39, 0.6)", color: "rgba(255, 255, 255, 0.72)" }}
                  >
                    {e.outcome}
                  </div>
                  <div className="text-xs text-white/70 group-hover:text-white transition-colors flex items-center gap-1.5 uppercase tracking-[0.12em]">
                    Plan this trip
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
