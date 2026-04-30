# Roamly

> A [MingLLM](https://mingllm.com) project.

AI travel planner that surfaces three real choices — best, cheapest, fastest — with the tradeoff in plain English. No 47-tab comparisons.

**Live demo:** [mingllm.com/demo-roamly-will-move-to-real-site-soon-tesla_19-thatguybob](https://mingllm.com/demo-roamly-will-move-to-real-site-soon-tesla_19-thatguybob)

## Stack

- **Next.js 15** (App Router) + React 19
- **Bun** (package manager + runtime — no node)
- **Tailwind CSS v4**
- **Vercel AI SDK** (`ai` + `@ai-sdk/openai`) for streaming chat
- **GSAP + ScrollTrigger** for scroll-triggered animations
- **cobe** for the WebGL globe in chat results
- **OpenAI GPT-4o** for parsing prompts + generating sample itineraries

## Running locally

Requires [bun](https://bun.sh) (`curl -fsSL https://bun.sh/install | bash`).

```bash
bun install
echo 'OPENAI_API_KEY=sk-...' > .env.local
unset OPENAI_API_KEY  # if your shell already has one set; .env.local won't override
bun dev
# → http://localhost:3018
```

> Note: Next reads `process.env` before `.env.local`, so a shell-level `OPENAI_API_KEY` will override the local file. Either unset it or update both.

## What it does

1. User types a trip prompt: `"Tokyo June 10–15, $1200, prefer nonstop"`
2. GPT-4o streams a few lines of reasoning, then calls the `showPackages` tool with exactly 3 packages: Best Overall / Cheapest / Fastest
3. Frontend renders streamed text + 3 `<PackageCard>`s + a spinning cobe globe with route arcs
4. User can refine: `"make the cheap one nonstop"` → cards re-render

## Project structure

```
app/
  page.tsx              landing page (Hero + sections)
  chat/page.tsx         the chat UI
  api/chat/route.ts     streamText endpoint with showPackages tool
  globals.css           Tailwind + liquid-glass + brand tokens
components/
  Chat.tsx              useChat hook, message rendering
  PackageCard.tsx       Best/Cheap/Fast cards + globe layout
  RouteGlobe.tsx        cobe 3D globe with markers
  Logo.tsx              wordmark + Sunset destination dot
  scroll.tsx            ScrollFade / ScrollStagger / ScrollHeading (GSAP)
  AnimatedHeading.tsx   character animation (page-load, used in Hero)
  FadeIn.tsx            simple fade-in wrappers
  VideoBg.tsx           lazy-loaded background videos
  landing/              Hero, HowItWorks, Features, Examples, FAQ, CTA, Footer
lib/
  schema.ts             zod schema for Package + showPackages tool
  prompt.ts             system prompt for GPT-4o
  sample-packages.ts    static demo data for the hero showcase
  videos.ts             video URL constants
  llm/                  (none yet — placeholder for future model swap)
```

## Brand colors

| Name | Hex | Use |
|------|-----|-----|
| Midnight | `#0B1F3A` | Dark text on light surfaces |
| Lagoon | `#1D9E75` | Primary brand accent |
| Seafoam | `#5DCAA5` | Secondary accent, icons on dark |
| Sand | `#F5F2EC` | Off-white text on dark |
| Sunset | `#EF9F27` | **CTA only** + destination dot in logo |

Available in Tailwind as `bg-midnight`, `text-lagoon`, etc. (defined in `app/globals.css` `@theme` block).

## Sample-itinerary disclaimer

All flight prices, hotel names, and routes are AI-generated samples — **not real bookable inventory**. Real Amadeus/Booking integration is on the v1 roadmap. Cards display a "Sample itinerary" footer to make this clear.

## Deployment

Currently deployed to AWS Lambda (Node 20 + Lambda Web Adapter, RESPONSE_STREAM mode) behind CloudFront, served at the path on mingllm.com. The `deploy/` directory has the build + patch scripts. See the project owner for redeploy access.

## Contributing

Pull requests welcome. For larger changes, open an issue first to discuss direction.

## License

Made by [MingLLM](https://mingllm.com). Private demo — all rights reserved.
