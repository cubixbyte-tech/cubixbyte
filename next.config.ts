import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Pending-clearance development media must never enter the public image proxy.
  images: {
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/visuals/**", search: "" },
    ],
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
