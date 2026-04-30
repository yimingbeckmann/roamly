import type { NextConfig } from "next";

const BASE_PATH = "/demo-roamly-will-move-to-real-site-soon-tesla_19-thatguybob";

const nextConfig: NextConfig = {
  output: "standalone",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH ?? undefined,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

// Surface the constant for the deploy script.
export const DEPLOY_BASE_PATH = BASE_PATH;

export default nextConfig;
