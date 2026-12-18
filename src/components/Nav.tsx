"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { albums } from "@/data/gallery";
import { profile } from "@/data/profile";
import { shatter, shimmerOnArrival } from "@/lib/shatter";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
  // The Gallery link shows up once src/data/gallery.ts has an album.
  ...(albums.length > 0 ? [{ href: "/gallery", label: "Gallery" }] : []),
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Clicked tab breaks into pieces; a same-page jump gets a shimmer when it lands.
  const onTab = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    shatter(e.currentTarget);
    if (pathname === "/" && href.startsWith("/#")) shimmerOnArrival(href.slice(1));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-colors ${scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-droid focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav className="mx-auto flex max-w-[1440px] items-center gap-6 px-4 py-3 sm:px-6 lg:px-10" aria-label="Main">
        <Link href="/#top" className="mr-auto flex items-center gap-2 font-display text-lg font-medium">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-droid font-display text-sm font-semibold text-ink">AK</span>
          {profile.name}
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={(e) => onTab(e, l.href)} className="text-muted transition-colors hover:text-fg">{l.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/#contact" onClick={(e) => onTab(e, "/#contact")} className="hidden rounded-full bg-droid px-4 py-2 text-sm font-medium text-ink transition hover:brightness-110 md:inline-flex">
          Hire me
        </Link>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="mx-auto grid max-w-[1440px] gap-1 px-4 pb-4 md:hidden">
          {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={(e) => { onTab(e, l.href); setOpen(false); }} className="block rounded-lg px-3 py-3 text-lg hover:bg-ink-3">{l.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
