# Roamly — Travel Site

Luxury travel concept site (Next.js 16.2.6 App Router, webpack).

## Run locally

```bash
bun install
bun run next dev --webpack -p 3020   # http://localhost:3020
```

## Routes

- `/` — split-screen hero with autoplaying CloudFront video background and "Hidden Gems" card
- `/destinations` — searchable popular-tours scroll row
- `/destinations/[id]` — full-bleed tour detail with info card (e.g. `/destinations/cold-islands-norway` uses an autoplaying video background)

## Stack

Next.js 16.2.6, React 19.2.4, framer-motion, lucide-react, Tailwind v4, TypeScript 5.9.3.

## Branch context

This branch (`site`) is the travel site only. See branch `waitlist` for the Roamly waitlist landing page; `main` holds the original travel-planner demo.
