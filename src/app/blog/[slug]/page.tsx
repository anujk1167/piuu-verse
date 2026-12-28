import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { profile } from "@/data/profile";
import { formatDate, getPost, posts } from "@/data/posts";
import { readingTime } from "@/lib/readingTime";

type Props = { params: Promise<{ slug: string }> };

// Every post is generated at build time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} · ${profile.name}`,
    description: post.summary,
    // This page is the original; cross-posted copies should point their canonical URL here.
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.summary, url, type: "article", publishedTime: post.date, authors: [profile.name] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <>
      <Nav />
      <main id="main">
        <article>
          <header id="top" className="relative overflow-hidden">
            <div className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
            <div className="relative mx-auto w-full max-w-[760px] px-4 pb-10 pt-12 sm:px-6 md:pt-20">
              <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
                ← All posts
              </Link>
              <p className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-droid">
                <span className="h-px w-6 bg-droid" aria-hidden />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden>·</span>
                <span>{readingTime(post.slug)}</span>
              </p>
              <h1 className="font-display text-[clamp(36px,6vw,60px)] font-medium leading-[1.04] tracking-[-0.03em] text-balance">{post.title}</h1>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>
                ))}
              </ul>
            </div>
          </header>

          <div className="mx-auto w-full max-w-[760px] border-t border-line px-4 pt-4 sm:px-6">
            <Body />
          </div>

          <footer className="mx-auto mb-20 mt-14 w-full max-w-[760px] space-y-6 px-4 sm:px-6">
            {post.crossPosts && post.crossPosts.length > 0 && (
              <p className="text-sm text-muted">
                Also published on{" "}
                {post.crossPosts.map((c, i) => (
                  <span key={c.url}>
                    {i > 0 && ", "}
                    <a href={c.url} target="_blank" rel="noopener" className="text-droid underline underline-offset-4">{c.platform}</a>
                  </span>
                ))}
                .
              </p>
            )}
            <section className="rounded-2xl border border-line bg-ink-2 p-6 md:p-8" aria-labelledby="cta">
              <h2 id="cta" className="font-display text-2xl font-medium tracking-tight">Building or securing a mobile app?</h2>
              <p className="mt-3 text-muted">I build Android and Flutter apps that are fast, reliable and hard to break, and I&apos;m open to new roles and freelance projects.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/#contact" className="inline-flex min-h-12 items-center rounded-full bg-droid px-6 font-medium text-ink transition hover:brightness-110">
                  Get in touch
                </Link>
                <Link href="/blog" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-medium transition hover:border-fg/40">
                  More posts
                </Link>
              </div>
            </section>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
