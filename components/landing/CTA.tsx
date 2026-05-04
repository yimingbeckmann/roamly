import Link from "next/link";
import { VideoBg } from "@/components/VideoBg";
import { ctaVideo } from "@/lib/videos";
import { ScrollFade } from "@/components/scroll";

export function CTA() {
  return (
    <section className="relative py-32 md:py-40 px-6 md:px-12 lg:px-16 section-divider">
      <div className="max-w-5xl mx-auto">
        <ScrollFade y={36} duration={1}>
          <div className="relative rounded-3xl overflow-hidden border border-white/15 min-h-[400px] md:min-h-[480px] flex items-center justify-center text-center">
            <VideoBg src={ctaVideo} overlayClassName="bg-gradient-to-b from-black/65 via-black/55 to-black/85" />
            <div className="relative z-10 px-6 py-16 md:py-20 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-normal tracking-display leading-[1.02]">
                Stop comparing tabs.
                <br />
                <span className="font-light text-white/85">Start packing.</span>
              </h2>
              <p className="text-base md:text-lg text-white/75 mt-7 max-w-md mx-auto leading-relaxed">
                Plan your next trip in under a minute. Free, no signup.
              </p>
              <div className="mt-9 flex flex-wrap gap-4 justify-center">
                <Link
                  href="/chat"
                  className="px-8 py-3 rounded-lg bg-sunset text-midnight text-sm font-semibold hover:opacity-95 transition-opacity shadow-[0_0_60px_-10px_var(--sunset)]"
                >
                  Plan your trip free →
                </Link>
                <Link
                  href="#examples"
                  className="group liquid-glass border border-white/20 px-8 py-3 rounded-lg text-sm font-medium text-white hover:border-sunset/60 hover:bg-white/[0.06] transition-all duration-300 inline-flex items-center gap-2 hover:shadow-[0_0_30px_-8px_var(--sunset)]"
                >
                  Browse examples
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollFade>
      </div>
    </section>
  );
}
