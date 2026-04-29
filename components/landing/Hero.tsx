import Link from "next/link";
import { VideoBg } from "@/components/VideoBg";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4";

export function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-gray-50">
      <VideoBg src={HERO_VIDEO} lazy={false} overlayClassName="bg-transparent" />

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6 md:px-12 lg:px-16">
          <div className="text-center -mt-32 md:-mt-56 lg:-mt-72">
            <div className="text-sm font-semibold text-gray-600 tracking-[0.18em] uppercase mb-5">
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
      </div>
    </section>
  );
}
