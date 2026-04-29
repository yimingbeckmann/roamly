"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollFadeProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  x?: number;
  delay?: number;
  duration?: number;
  start?: string;
  ease?: string;
}

export function ScrollFade({
  children,
  className = "",
  y = 24,
  x = 0,
  delay = 0,
  duration = 0.9,
  start = "top 85%",
  ease = "power2.out",
}: ScrollFadeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.from(ref.current, {
        opacity: 0,
        y,
        x,
        duration,
        delay,
        ease,
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none none",
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ScrollStaggerProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

export function ScrollStagger({
  children,
  className = "",
  y = 28,
  stagger = 0.1,
  duration = 0.8,
  delay = 0,
  start = "top 85%",
}: ScrollStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.from(ref.current.children, {
        opacity: 0,
        y,
        duration,
        stagger,
        delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none none",
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ScrollHeadingProps {
  text: string;
  className?: string;
  mutedSecondLine?: boolean;
  charDelay?: number;
  start?: string;
}

/**
 * Multi-line heading. Word-stagger animation triggered on scroll into view.
 * Use `\n` to split lines. If `mutedSecondLine`, the second line gets reduced opacity styling.
 */
export function ScrollHeading({
  text,
  className = "",
  mutedSecondLine = false,
  charDelay = 0.04,
  start = "top 80%",
}: ScrollHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const words = ref.current.querySelectorAll<HTMLElement>("[data-w]");
      gsap.from(words, {
        opacity: 0,
        y: 18,
        x: -10,
        duration: 0.75,
        stagger: charDelay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: "play none none none",
        },
      });
    },
    { scope: ref }
  );

  const lines = text.split("\n");

  return (
    <h2 ref={ref} className={className}>
      {lines.map((line, i) => (
        <div
          key={i}
          className={`flex flex-wrap gap-x-[0.25em] ${
            mutedSecondLine && i === 1 ? "text-white/40" : ""
          }`}
        >
          {line.split(" ").map((word, j) => (
            <span key={`${i}-${j}`} data-w className="inline-block whitespace-nowrap">
              {word}
            </span>
          ))}
        </div>
      ))}
    </h2>
  );
}
