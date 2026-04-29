"use client";

import { useEffect, useRef, useState } from "react";

interface VideoBgProps {
  src: string;
  className?: string;
  overlayClassName?: string;
  /** Lazy mount the <video> only when scrolled close to viewport. Default true. */
  lazy?: boolean;
}

export function VideoBg({
  src,
  className = "",
  overlayClassName = "bg-black/55",
  lazy = true,
}: VideoBgProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(!lazy);

  useEffect(() => {
    if (!lazy || active || !ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [lazy, active]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {active && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
