// Blog posts. To add one:
//   1. Write the post body in src/content/blog/<slug>.mdx
//   2. Add an entry below with the same slug (newest posts can go anywhere; they're sorted by date).
//   3. If you cross-post it (dev.to, Hashnode, Medium), add the link to crossPosts, and set the
//      copy's "canonical URL" on that platform to https://<your-site>/blog/<slug>.

export type Post = {
  slug: string;
  title: string;
  summary: string; // one or two sentences, shown on cards and in search results
  date: string; // YYYY-MM-DD
  tags: string[];
  crossPosts?: { platform: string; url: string }[];
};

const all: Post[] = [
  {
    slug: "java-checks-fell-in-minutes",
    title: "The Java checks fell in minutes. So I moved them.",
    summary:
      "How a JADX audit breaks Java-layer root detection on a typical Android app, and how native C++, the Keystore TEE, RASP and server-side nonces make it expensive to attack.",
    date: "2026-12-13",
    tags: ["Android", "Security", "NDK"],
  },
];

export const posts = [...all].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
