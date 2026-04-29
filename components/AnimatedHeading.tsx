"use client";

import { useEffect, useState } from "react";

interface AnimatedHeadingProps {
  text: string;
  delay?: number;
  charDelay?: number;
  className?: string;
  accentClassName?: string;
  align?: "left" | "center";
}

/**
 * Splits a heading into characters that animate in left-to-right.
 * Wraps WORDS in inline-flex containers so line wrapping happens between
 * words, not in the middle of them.
 *
 * Multi-line: separate with `\n`. Prefix a line with `@` for accent styling.
 */
export function AnimatedHeading({
  text,
  delay = 200,
  charDelay = 30,
  className = "",
  accentClassName = "",
  align = "left",
}: AnimatedHeadingProps) {
  const [start, setStart] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStart(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const lines = text.split("\n");

  let globalCharIdx = 0;

  return (
    <h1 className={className}>
      {lines.map((rawLine, lineIdx) => {
        const isAccent = rawLine.startsWith("@");
        const line = isAccent ? rawLine.slice(1) : rawLine;
        const words = line.split(" ");

        return (
          <div
            key={lineIdx}
            className={`flex flex-wrap gap-x-[0.25em] ${
              align === "center" ? "justify-center" : "justify-start"
            } ${isAccent ? accentClassName : ""}`}
          >
            {words.map((word, wordIdx) => (
              <span key={wordIdx} className="inline-flex whitespace-nowrap">
                {Array.from(word).map((ch) => {
                  const i = globalCharIdx++;
                  return (
                    <span
                      key={i}
                      className="inline-block transition-all duration-500 ease-out"
                      style={{
                        opacity: start ? 1 : 0,
                        transform: start ? "translateX(0)" : "translateX(-18px)",
                        transitionDelay: `${i * charDelay}ms`,
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            ))}
          </div>
        );
      })}
    </h1>
  );
}
