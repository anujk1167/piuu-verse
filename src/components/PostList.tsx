import Link from "next/link";
import { formatDate, type Post } from "@/data/posts";
import { readingTime } from "@/lib/readingTime";
import { Icon, Reveal } from "./ui";

// A list of post rows, used on the home page and on /blog.
export function PostList({ posts, headingLevel = "h3" }: { posts: Post[]; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <ul className="border-t border-line">
      {posts.map((p, i) => (
        <li key={p.slug} className="border-b border-line">
          <Reveal delay={i * 0.05}>
            <Link
              href={`/blog/${p.slug}`}
              className="group grid gap-3 py-8 md:grid-cols-[160px_minmax(0,1fr)_auto] md:items-start md:gap-10"
            >
              <p className="pt-1 text-sm text-muted">
                <time dateTime={p.date}>{formatDate(p.date)}</time>
                <span className="block">{readingTime(p.slug)}</span>
              </p>
              <div>
                <H className="font-display text-2xl font-medium leading-snug tracking-tight text-balance transition-colors group-hover:text-droid md:text-3xl">
                  {p.title}
                </H>
                <p className="mt-3 max-w-2xl text-muted">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>
                  ))}
                </ul>
              </div>
              <span className="hidden h-11 w-11 place-items-center rounded-full border border-line text-muted transition group-hover:border-droid group-hover:text-droid md:grid" aria-hidden>
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
