import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    // Next.js 16 only allows quality 75 by default; the hero illustration
    // needs a higher value to keep its flat sky gradient free of banding.
    qualities: [75, 90],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
