import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// `npm run build` makes a normal Next.js build (best for Vercel).
// `npm run export` writes a fully static site to ./out that any static host can serve.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Blog posts are .mdx files in src/content/blog.
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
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

// Plugins are given by name (not imported) so Turbopack can use them.
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});

export default withMDX(nextConfig);
