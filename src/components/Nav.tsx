"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#security", label: "Security" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      <nav className="mx-auto flex max-w-[1240px] items-center gap-6 px-4 py-3 sm:px-6 lg:px-8" aria-label="Main">
        <a href="#top" className="mr-auto flex items-center gap-2 font-display text-lg font-medium">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-droid font-display text-sm font-semibold text-ink">AK</span>
          {profile.name}
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-muted transition-colors hover:text-fg">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-droid px-4 py-2 text-sm font-medium text-ink transition hover:brightness-110 md:inline-flex">
          Hire me
        </a>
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
        <ul id="mobile-menu" className="mx-auto grid max-w-[1240px] gap-1 px-4 pb-4 md:hidden">
          {[...links, { href: "#contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-lg hover:bg-ink-3">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
