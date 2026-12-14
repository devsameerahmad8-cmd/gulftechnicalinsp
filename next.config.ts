import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow hydration/HMR when the app is opened via 127.0.0.1 in local dev.
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    const media = [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ];
    return [
      { source: "/videos/:path*", headers: media },
      { source: "/images/:path*", headers: media },
      { source: "/card-logos/:path*", headers: media },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
