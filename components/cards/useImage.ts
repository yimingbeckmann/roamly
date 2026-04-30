"use client";

import { useEffect, useState } from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const cache: Record<string, string | null> = {};
const inflight: Record<string, Promise<string | null>> = {};

export function fetchImage(query: string, type: "destination" | "hotel" | "hotel-banner" = "destination"): Promise<string | null> {
  const key = `${type}:${query}`;
  if (key in cache) return Promise.resolve(cache[key]);
  if (!inflight[key]) {
    inflight[key] = fetch(`${BASE_PATH}/api/images?query=${encodeURIComponent(query)}&type=${type}`)
      .then((r) => r.json())
      .then((d) => {
        cache[key] = d.url ?? null;
        return cache[key];
      })
      .catch(() => {
        cache[key] = null;
        return null;
      });
  }
  return inflight[key];
}

export function useImage(query: string | undefined, type: "destination" | "hotel" | "hotel-banner" = "destination") {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!query) return;
    let cancelled = false;
    fetchImage(query, type).then((u) => {
      if (!cancelled) setUrl(u);
    });
    return () => {
      cancelled = true;
    };
  }, [query, type]);
  return url;
}
