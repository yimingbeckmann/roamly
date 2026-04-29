import Link from "next/link";
import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="fixed top-4 inset-x-4 z-30 flex justify-center pointer-events-none">
      <div className="liquid-glass rounded-full border border-white/15 px-4 md:px-5 h-12 flex items-center gap-2 md:gap-6 pointer-events-auto w-full max-w-3xl">
        <Link href="/" className="flex items-center pl-2">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-[13px] text-white/70 ml-auto mr-2">
          <a href="#how" className="hover:text-white transition-colors">How it works</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#examples" className="hover:text-white transition-colors">Examples</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </nav>
        <Link
          href="/chat"
          className="ml-auto md:ml-0 text-[13px] font-medium px-4 py-1.5 rounded-full bg-sunset text-midnight hover:opacity-95 transition-opacity"
        >
          Plan a trip →
        </Link>
      </div>
    </header>
  );
}
