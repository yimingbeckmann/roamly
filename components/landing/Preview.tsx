import { ScrollFade } from "@/components/scroll";

const PREVIEW_PACKAGES = [
  {
    label: "Best",
    accent: "#ef9f27",
    price: "$1,184",
    route: "JFK → HND",
    detail: "Nonstop · 4★ Shibuya hotel",
    tradeoff: "Best mix of comfort and price.",
  },
  {
    label: "Cheapest",
    accent: "#f47560",
    price: "$867",
    route: "JFK → HND",
    detail: "1 stop in ICN · 3★ near station",
    tradeoff: "Saves $317 with a 2h Seoul layover.",
  },
  {
    label: "Fastest",
    accent: "#7c6ce0",
    price: "$1,420",
    route: "JFK → HND",
    detail: "Nonstop 13h · Hotel at airport",
    tradeoff: "Lands 6h sooner — costs $236 more.",
  },
];

export function Preview() {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <ScrollFade y={20} duration={0.7} className="max-w-2xl mb-12 md:mb-16">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/55 mb-4">A quick look</div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-normal tracking-section leading-[1.05]">
            One prompt in.
            <br />
            <span className="text-white/40">Three decisions out.</span>
          </h2>
        </ScrollFade>

        <ScrollFade y={32} duration={0.9}>
          <div
            className="relative rounded-2xl md:rounded-3xl overflow-hidden p-5 md:p-8 text-left mx-auto max-w-5xl"
            style={{
              background: "linear-gradient(180deg, rgba(22,19,31,0.92) 0%, rgba(13,11,20,0.96) 100%)",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow:
                "0 60px 120px -40px rgba(0, 0, 0, 0.7), 0 30px 60px -30px rgba(239, 159, 39, 0.15), inset 0 1px 0 rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div
              className="absolute -top-32 -right-32 w-72 h-72 rounded-full opacity-30 blur-3xl pointer-events-none"
              style={{ background: "rgba(239, 159, 39, 0.4)" }}
            />
            <div
              className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full opacity-25 blur-3xl pointer-events-none"
              style={{ background: "rgba(124, 108, 224, 0.4)" }}
            />

            <div className="relative">
              <div className="flex items-center gap-2 mb-5">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-white/15" />
                  <span className="size-2.5 rounded-full bg-white/15" />
                  <span className="size-2.5 rounded-full bg-white/15" />
                </div>
                <div className="ml-3 text-[11px] uppercase tracking-[0.22em] text-white/40 font-semibold">
                  roamly · live
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-[11px] text-white/40">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ready
                </div>
              </div>

              <div className="flex justify-end mb-5">
                <div
                  className="text-sm md:text-[15px] px-4 py-2.5 rounded-2xl rounded-br-md text-white max-w-md"
                  style={{ background: "rgba(255, 255, 255, 0.08)" }}
                >
                  Tokyo June 10–15, $1200, prefer nonstop
                </div>
              </div>

              <div className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-3 font-semibold">
                Three options · tradeoff included
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {PREVIEW_PACKAGES.map((p) => (
                  <div
                    key={p.label}
                    className="relative rounded-xl p-4 overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      className="absolute -top-12 -right-12 w-24 h-24 rounded-full opacity-30 blur-3xl"
                      style={{ background: p.accent }}
                    />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-[10px] uppercase tracking-[0.18em] font-semibold px-2 py-0.5 rounded-full"
                          style={{
                            color: p.accent,
                            background: `${p.accent}1f`,
                            boxShadow: `inset 0 0 0 1px ${p.accent}55`,
                          }}
                        >
                          {p.label}
                        </span>
                        <span className="text-base font-semibold text-white">{p.price}</span>
                      </div>
                      <div className="text-sm text-white/85 font-medium">{p.route}</div>
                      <div className="text-[11px] text-white/55 mt-0.5">{p.detail}</div>
                      <div
                        className="text-[11px] mt-3 leading-snug"
                        style={{ color: "#d8d2c4" }}
                      >
                        {p.tradeoff}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}
