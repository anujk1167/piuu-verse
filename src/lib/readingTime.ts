import { readFileSync } from "node:fs";
import path from "node:path";

// Server-only: reads a post's .mdx file at build time and estimates reading time at ~200 words a minute.
export function readingTime(slug: string) {
  const text = readFileSync(path.join(process.cwd(), "src/content/blog", `${slug}.mdx`), "utf8");
  const words = text.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
