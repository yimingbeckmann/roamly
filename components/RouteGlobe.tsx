"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import type { Package } from "@/lib/schema";

interface RouteGlobeProps {
  packages: Package[];
  className?: string;
}

export function RouteGlobe({ packages, className = "" }: RouteGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(0);
  const widthRef = useRef(0);

  useEffect(() => {
    if (!canvasRef.current || packages.length === 0) return;
    const canvas = canvasRef.current;
    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf: number;

    const f0 = packages[0].flight;
    const dep: [number, number] = [f0.departureLat, f0.departureLng];
    const markers = [
      { location: dep, size: 0.06 },
      ...packages.map((p) => ({
        location: [p.flight.arrivalLat, p.flight.arrivalLng] as [number, number],
        size: 0.05,
      })),
    ];

    const targetPhi = -((f0.departureLng + f0.arrivalLng) / 2) * (Math.PI / 180) - Math.PI / 2;
    phiRef.current = targetPhi;

    function start(width: number) {
      widthRef.current = width;
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: width * 2,
        height: width * 2,
        phi: targetPhi,
        theta: 0.3,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 4,
        baseColor: [0.25, 0.25, 0.28],
        markerColor: [0.36, 0.79, 0.65],
        glowColor: [0.05, 0.05, 0.06],
        markers,
      });

      function animate() {
        if (!globe) return;
        phiRef.current += 0.003;
        globe.update({ phi: phiRef.current, theta: 0.3 });
        raf = requestAnimationFrame(animate);
      }
      animate();
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
      });
    }

    if (canvas.offsetWidth > 0) {
      start(canvas.offsetWidth);
    } else {
      const ro = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect.width ?? 0;
        if (w > 0) {
          ro.disconnect();
          start(w);
        }
      });
      ro.observe(canvas);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (globe) globe.destroy();
    };
  }, [packages]);

  if (packages.length === 0) return null;

  const dep = packages[0].flight.departureCity;
  const arrivals = Array.from(new Set(packages.map((p) => p.flight.arrivalCity)));

  return (
    <div className={`relative ${className}`}>
      <div className="relative aspect-square">
        <canvas
          ref={canvasRef}
          className="w-full h-full transition-opacity duration-1000"
          style={{ opacity: 0 }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-lagoon/10" />
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
        <span className="text-[var(--fg)]/85">{dep}</span>
        <RouteLine />
        <span className="text-lagoon">{arrivals.join(" / ")}</span>
      </div>
    </div>
  );
}

function RouteLine() {
  return (
    <svg width="48" height="10" viewBox="0 0 48 10" className="overflow-visible">
      <defs>
        <linearGradient id="routeFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--fg)" stopOpacity="0.25" />
          <stop offset="1" stopColor="var(--lagoon)" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M 1 5 Q 24 -4 47 5"
        fill="none"
        stroke="url(#routeFade)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      <circle cx="1" cy="5" r="1.5" fill="var(--fg)" opacity="0.7" />
      <circle cx="47" cy="5" r="1.8" fill="var(--lagoon)" />
      <path d="M 44 3 L 47 5 L 44 7" fill="none" stroke="var(--lagoon)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
