import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { albums } from "@/data/gallery";
import { profile } from "@/data/profile";

const description = "Conferences, office life and the people I build with.";

export const metadata: Metadata = {
  title: `Gallery · ${profile.name}`,
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { title: `Gallery · ${profile.name}`, description, url: "/gallery", type: "website" },
};

export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <header id="top" className="relative overflow-hidden">
          <div className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
          <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-12 pt-12 sm:px-6 md:pb-16 md:pt-20 lg:px-10">
            <p className="mb-4 flex items-center gap-2 text-sm text-droid">
              <span className="h-px w-6 bg-droid" aria-hidden />
              Gallery
            </p>
            <h1 className="font-display text-[clamp(40px,6vw,72px)] font-medium leading-[1] tracking-[-0.03em]">Beyond the code</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{description}</p>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1440px] px-4 pb-24 sm:px-6 lg:px-10">
          {albums.length > 0 ? (
            <Gallery albums={albums} filters />
          ) : (
            <p className="text-muted">
              No photos yet. <Link href="/" className="text-droid underline underline-offset-4">Back to the portfolio</Link>
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
