import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <Logo />
        <div className="flex flex-wrap items-center gap-6 text-[13px] text-white/55">
          <a href="#how" className="hover:text-white transition-colors">How it works</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          <Link href="/chat" className="hover:text-white transition-colors">Plan a trip</Link>
        </div>
        <div className="text-[12px] text-white/40 tracking-wider uppercase">
          © {new Date().getFullYear()} Roamly · Made by{" "}
          <a
            href="https://mingllm.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white transition-colors"
          >
            MingLLM
          </a>
        </div>
      </div>
    </footer>
  );
}
