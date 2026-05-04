import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Roamly — Decisions, not options.";
const description =
  "AI travel planner that surfaces three real choices: best, cheapest, fastest. With the tradeoff in plain English.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Roamly",
  authors: [{ name: "MingLLM", url: "https://mingllm.com" }],
  keywords: [
    "AI travel planner",
    "trip planning",
    "AI itinerary",
    "flight comparison",
    "travel AI",
    "best cheapest fastest",
  ],
  openGraph: {
    title,
    description,
    siteName: "Roamly",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@mingllm",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
