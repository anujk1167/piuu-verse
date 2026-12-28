import type { NextConfig } from "next";const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi load dev-server JS (otherwise it never hydrates).
  allowedDevOrigins: ["10.221.244.9", "10.*.*.*", "192.168.*.*"],
  ...(staticExport ? { output: "export" as const, images: { unoptimized: true } } : {}),
  pageExtensions: ["tsx", "ts", "jsx", "js", ...(staticExport ? [] : ["server.ts"])],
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
