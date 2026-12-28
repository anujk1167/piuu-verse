"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Album, Category, Media } from "@/data/gallery";

// One full-width slide. Portrait photos and videos are shown whole, over a blurred copy of themselves.
function Slide({ m, active, reduce, eager }: { m: Media; active: boolean; reduce: boolean | null; eager: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (active && !reduce) v.play().catch(() => {});
    else v.pause();
  }, [active, reduce]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink">
      {m.type === "video" ? (
        <>
          <video src={m.src} muted loop playsInline preload="metadata" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
          <video ref={video} src={m.src} muted loop playsInline preload="metadata" aria-label={m.alt} className="relative h-full w-full object-contain" />
          <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs text-fg">▶ Video</span>
        </>
      ) : (
        <>
          <Image src={m.src} alt="" aria-hidden fill sizes="40px" className="scale-110 object-cover opacity-50 blur-2xl" />
          <Image
            src={m.src}
            alt={m.alt}
            fill
            placeholder="blur"
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1240px) 1180px, 100vw"
            className="object-contain"
          />
        </>
      )}
    </div>
  );
}

function Carousel({ album }: { album: Album }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const startX = useRef<number | null>(null);
  const n = album.items.length;
  const go = (i: number) => setIndex((i + n) % n);
  const current = album.items[index];

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line shadow-[0_30px_80px_-30px_rgba(61,220,132,0.25)]"
      role="region"
      aria-roledescription="carousel"
      aria-label={album.title}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div
        className={`flex aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/9] ${reduce ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"}`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {album.items.map((m, i) => (
          <div
            key={`${album.id}-${i}`}
            className="h-full w-full flex-none"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}${m.caption ? `: ${m.caption}` : ""}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <Slide m={m} active={i === index} reduce={reduce} eager={i === 0} />
          </div>
        ))}
      </div>

      {/* Title and description over the bottom of the slide */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-5 pb-12 pt-20 sm:px-10 sm:pb-14" aria-live="polite">
        {current.caption && <p className="font-display text-xl font-medium text-white sm:text-3xl">{current.caption}</p>}
        {current.description && <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">{current.description}</p>}
      </div>

      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/70 text-fg backdrop-blur transition hover:border-droid hover:text-droid sm:left-5"
            aria-label="Previous slide"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/70 text-fg backdrop-blur transition hover:border-droid hover:text-droid sm:right-5"
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 sm:bottom-5">
            {album.items.map((m, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}${m.caption ? `: ${m.caption}` : ""}`}
                aria-current={i === index}
                className="grid h-6 w-6 place-items-center"
              >
                <span className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-droid" : "w-2 bg-white/50 hover:bg-white/80"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Albums as carousels: each album's videos first, then its photos, with category filters on /gallery.
export function Gallery({ albums, filters = false }: { albums: Album[]; filters?: boolean }) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const present = Array.from(new Set(albums.map((a) => a.category)));
  const shown = filter === "All" ? albums : albums.filter((a) => a.category === filter);

  return (
    <>
      {filters && present.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter albums">
          {(["All", ...present] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`min-h-10 rounded-full border px-4 text-sm transition ${filter === c ? "border-droid bg-droid text-ink" : "border-line text-muted hover:border-fg/40 hover:text-fg"}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="space-y-14">
        {shown.map((album) => (
          <li key={album.id}>
            {(albums.length > 1 || album.description) && (
              <header className="mb-5">
                <p className="text-sm text-droid">{[album.category, album.date].filter(Boolean).join(" · ")}</p>
                <h3 className="mt-1 font-display text-2xl font-medium md:text-3xl">{album.title}</h3>
                {album.description && <p className="mt-2 max-w-2xl text-muted">{album.description}</p>}
              </header>
            )}
            <Carousel album={album} />
          </li>
        ))}
      </ul>
    </>
  );
}
