import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { PostList } from "@/components/PostList";
import { Footer } from "@/components/Sections";
import { profile } from "@/data/profile";
import { posts } from "@/data/posts";

const description = "Notes on Android, Flutter and mobile app security from building national-scale apps.";

export const metadata: Metadata = {
  title: `Blog · ${profile.name}`,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: `Blog · ${profile.name}`, description, url: "/blog", type: "website" },
};

export default function BlogIndex() {
  return (
    <>
      <Nav />
      <main id="main">
        <header id="top" className="relative overflow-hidden">
          <div className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-12 pt-12 sm:px-6 md:pb-16 md:pt-20 lg:px-10">
            <p className="mb-4 flex items-center gap-2 text-sm text-droid">
              <span className="h-px w-6 bg-droid" aria-hidden />
              Blog
            </p>
            <h1 className="font-display text-[clamp(40px,6vw,72px)] font-medium leading-[1] tracking-[-0.03em]">Notes from the build</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{description}</p>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1440px] px-4 pb-24 sm:px-6 lg:px-10">
          <PostList posts={posts} headingLevel="h2" />
        </div>
      </main>
      <Footer />
    </>
  );
}
