import Link from "next/link";
import { VideoBg } from "@/components/VideoBg";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4";

export function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-gray-50">
      <VideoBg src={HERO_VIDEO} lazy={false} overlayClassName="bg-transparent" />

      <div className="relative z-10 h-full flex flex-col hero-fade">
        <div className="flex-1 flex items-center justify-center px-6 md:px-12 lg:px-16 pt-20">
          <div className="text-center md:-mt-24 lg:-mt-32">
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase mb-5 px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(239, 159, 39, 0.12)",
                color: "#d97706",
                boxShadow: "inset 0 0 0 1px rgba(239, 159, 39, 0.3)",
              }}
            >
              <span
                className="size-1.5 rounded-full"
                style={{ background: "#ef9f27", boxShadow: "0 0 8px #ef9f27" }}
              />
              AI Travel Planner
            </div>

            <div className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter text-gray-500">
              Decisions.
            </div>
            <div
              className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter"
              style={{ color: "#202A36", marginTop: "-12px" }}
            >
              Not options.
            </div>

            <p className="text-lg md:text-xl text-gray-600 mt-7 mb-8 max-w-2xl mx-auto leading-relaxed">
              Tell us where you want to go. We&apos;ll surface three real choices &mdash; best, cheapest, fastest &mdash; with the tradeoff in plain English.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#how"
                className="px-5 py-2 rounded-full bg-gray-300 text-gray-800 text-sm font-medium hover:bg-gray-400 transition-colors"
              >
                Discover
              </a>
              <Link
                href="/chat"
                className="px-5 py-2 rounded-full text-white text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#202A36" }}
              >
                Plan a trip
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hero-scroll-hint">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-700/70 font-semibold">
            Scroll
          </span>
          <span className="relative inline-block w-[18px] h-[28px] rounded-full border border-gray-700/50">
            <span className="hero-scroll-dot" />
          </span>
        </div>
      </div>
    </section>
  );
}
