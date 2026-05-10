# Roamly — Waitlist

Dark hero waitlist landing for **Roamly**, an AI travel agent that plans, books, and adapts every trip automatically.

## Stack

React 18 + TypeScript + Tailwind CSS + Vite. Single-page (`src/App.tsx`).

## Run locally

```bash
bun install
bun run dev   # http://localhost:5180
```

> The dev server expects bun. If you prefer npm/pnpm, swap commands accordingly.

## Notable bits

- **Three-panel synced video** — one hidden `<video>` is captured frame-by-frame into offscreen canvases via `requestVideoFrameCallback`, then ping-ponged at 30 FPS to create a boomerang loop without `currentTime` seeking (which lags badly).
- **One frame, three slices** — every render frame, each visible canvas draws a horizontal slice of the same source frame, computed against the combined cover-fitted display surface so the three panels look like one continuous video.
- **Local boomerang video** — `public/boomerang.mp4` is committed (≈28 MB) so the canvas pipeline can read pixels without CORS or CloudFront streaming jitter.

## Branch context

This branch (`waitlist`) is independent from `main` (the original travel-planner demo).
