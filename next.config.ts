import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Blog posts are .mdx files in src/content/blog. `route.server.ts` (visit counter) needs a server, so exports skip it.
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx", ...(staticExport ? [] : ["server.ts"])],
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
