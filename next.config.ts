import type { NextConfig } from "next";

// `npm run build` makes a normal Next.js build (best for Vercel).
// `npm run export` writes a fully static site to ./out that any static host can serve.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi load dev-server JS (otherwise it never hydrates).
  allowedDevOrigins: ["10.221.244.9", "10.*.*.*", "192.168.*.*"],
  ...(staticExport ? { output: "export" as const, images: { unoptimized: true } } : {}),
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
