"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#examples", label: "Examples" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-4 z-30 flex justify-center pointer-events-none">
      <div className="w-full max-w-3xl pointer-events-auto">
        <div className="liquid-glass rounded-full border border-white/15 px-4 md:px-5 h-12 flex items-center gap-2 md:gap-6">
          <Link href="/" className="flex items-center pl-2" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-[13px] text-white/70 ml-auto mr-2">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <Link
            href="/chat"
            className="ml-auto md:ml-0 text-[13px] font-medium px-4 py-1.5 rounded-full bg-sunset text-midnight hover:opacity-95 transition-opacity"
          >
            Plan a trip →
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center size-9 -mr-1 rounded-full text-white/80 hover:text-white transition-colors"
          >
            <span className="relative w-5 h-3 inline-block">
              <span
                className={`absolute left-0 right-0 h-px bg-current transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-px bg-current transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            open ? "max-h-72 mt-2 opacity-100" : "max-h-0 mt-0 opacity-0"
          }`}
        >
          <div className="liquid-glass rounded-2xl border border-white/15 p-2 flex flex-col">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[14px] text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
