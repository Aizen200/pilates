import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Placeholder photos are served from the template's CDN.
    // Replace with your own studio photos in /public and remove this entry.
    remotePatterns: [new URL("https://framerusercontent.com/images/**")],
  },
};

export default nextConfig;
