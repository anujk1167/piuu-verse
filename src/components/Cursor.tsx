"use client";

import { useEffect, useRef } from "react";

/*
 * Scanner reticle cursor. Desktop only (fine pointer + hover), off for reduced motion.
 *
 * Modes, picked from what is under the pointer:
 *   idle   – four corner brackets trail the pointer with a small dot at the centre
 *   lock   – brackets snap around a link/button and show a short label
 *   tap    – fingertip ring over the phone mockup
 *   text   – blinking terminal caret over readable text
 * Every click sends out a scan pulse.
 *
 * Position is written straight to the DOM in one rAF loop, so moving the
 * mouse never re-renders React.
 */

type Mode = "idle" | "lock" | "tap" | "text" | "hidden";

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, input[type="submit"], input[type="button"], [data-cursor]';
const TEXT = "p, h1, h2, h3, h4, h5, h6, li, dd, dt, blockquote, figcaption, pre, code, textarea, input";
const IDLE_SIZE = 26;
const LOCK_PAD = 6;
// Elements bigger than this (whole cards) don't get the brackets snapped around them.
const MAX_LOCK_W = 460;
const MAX_LOCK_H = 220;

function labelFor(el: Element): string {
  const explicit = (el as HTMLElement).dataset?.cursor;
  if (explicit) return explicit;
  const href = el.getAttribute("href") ?? "";
  const text = (el.textContent ?? "").toLowerCase();
  if (href.startsWith("mailto:")) return "mail";
  if (href.startsWith("tel:")) return "call";
  if (href.includes("#contact")) return "contact";
  if (href.endsWith(".pdf") || text.includes("resume")) return "resume";
  if (el.getAttribute("target") === "_blank") return "open ↗";
  if (el.tagName === "A") return "open";
  return "press";
}

export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLDivElement>(null);
  const finger = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const html = document.documentElement;
    html.classList.add("has-scanner");

    const p = { x: -100, y: -100 }; // pointer
    const b = { x: -100, y: -100, w: IDLE_SIZE, h: IDLE_SIZE }; // drawn box (centre + size)
    let mode: Mode = "hidden";
    let lockEl: Element | null = null;
    let seen = false;
    let raf = 0;

    const setMode = (m: Mode) => {
      if (m === mode) return;
      mode = m;
      root.current?.setAttribute("data-mode", m);
    };

    const pick = () => {
      if (!seen) return;
      const el = document.elementFromPoint(p.x, p.y);
      if (!el) return setMode("hidden");
      if (el.closest('[data-cursor-zone="phone"]')) {
        lockEl = null;
        return setMode("tap");
      }
      const hit = el.closest(INTERACTIVE);
      if (hit) {
        const r = hit.getBoundingClientRect();
        // Small targets get the brackets snapped around them; big cards keep a labelled reticle at the pointer.
        lockEl = r.width <= MAX_LOCK_W && r.height <= MAX_LOCK_H ? hit : null;
        if (label.current) label.current.textContent = labelFor(hit);
        return setMode("lock");
      }
      lockEl = null;
      setMode(el.closest(TEXT) ? "text" : "idle");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      p.x = e.clientX;
      p.y = e.clientY;
      if (!seen) {
        seen = true;
        b.x = p.x;
        b.y = p.y;
      }
      pick();
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) setMode("hidden");
    };
    const onScroll = () => pick();

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !root.current) return;
      const ring = document.createElement("div");
      ring.className = mode === "tap" ? "scan-pulse scan-pulse--tap" : "scan-pulse";
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      root.current.appendChild(ring);
      ring
        .animate(
          [
            { transform: "translate(-50%, -50%) scale(0.4)", opacity: 0.9 },
            { transform: "translate(-50%, -50%) scale(4.5)", opacity: 0 },
          ],
          { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" },
        )
        .finished.then(() => ring.remove(), () => ring.remove());
      // brackets squeeze in for a beat
      box.current?.animate([{ scale: "1" }, { scale: "0.82" }, { scale: "1" }], { duration: 220, easing: "ease-out" });
    };

    const tick = () => {
      let tx = p.x;
      let ty = p.y;
      let tw = IDLE_SIZE;
      let th = IDLE_SIZE;
      let k = 0.24;
      if (mode === "lock" && lockEl?.isConnected) {
        const r = lockEl.getBoundingClientRect();
        tx = r.left + r.width / 2;
        ty = r.top + r.height / 2;
        tw = r.width + LOCK_PAD * 2;
        th = r.height + LOCK_PAD * 2;
        k = 0.28;
      } else if (mode === "lock") {
        tw = th = 44;
      }
      b.x += (tx - b.x) * k;
      b.y += (ty - b.y) * k;
      b.w += (tw - b.w) * k;
      b.h += (th - b.h) * k;

      if (box.current) {
        box.current.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0)`;
        box.current.style.width = `${b.w}px`;
        box.current.style.height = `${b.h}px`;
      }
      // no room above (e.g. the nav bar): put the label under the brackets
      label.current?.classList.toggle("below", b.y - b.h / 2 < 22);
      const at = `translate3d(${p.x}px, ${p.y}px, 0)`;
      if (dot.current) dot.current.style.transform = at;
      if (caret.current) caret.current.style.transform = at;
      if (finger.current) finger.current.style.transform = at;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
      html.classList.remove("has-scanner");
    };
  }, []);

  return (
    <div ref={root} className="scanner" data-mode="hidden" aria-hidden>
      <div ref={box} className="scanner-box">
        <i className="tl" />
        <i className="tr" />
        <i className="bl" />
        <i className="br" />
        <span ref={label} className="scanner-label" />
      </div>
      <div ref={dot} className="scanner-dot" />
      <div ref={caret} className="scanner-caret" />
      <div ref={finger} className="scanner-finger" />
    </div>
  );
}
