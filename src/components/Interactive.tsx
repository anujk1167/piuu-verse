"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile, securityStory, services } from "@/data/profile";


export function Services() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {services.map((s, i) => {
        const isOpen = open === i;
        return (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.06 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-2 p-6 transition-colors hover:border-droid/40 md:p-8"
          >
            <span className="absolute right-6 top-6 font-display text-5xl font-light text-line transition-colors group-hover:text-droid/30" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mb-3 pr-16 font-display text-2xl font-medium">{s.title}</h3>
            <p className="mb-5 text-muted">{s.blurb}</p>
            <ul className="mb-5 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <li key={t} className="rounded-full bg-ink-3 px-3 py-1 text-sm text-droid">{t}</li>
              ))}
            </ul>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="mt-auto flex min-h-11 items-center justify-between border-t border-line pt-4 text-left text-sm text-fg/90"
            >
              The technical detail
              <span className={`text-xl text-droid transition-transform ${isOpen ? "rotate-45" : ""}`} aria-hidden>+</span>
            </button>
            {isOpen && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="pt-3 text-sm leading-relaxed text-muted">
                {s.detail}
              </motion.p>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}

export function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0); // number of completed lines
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!inView || reduce) return;
    if (step >= securityStory.length) return;
    const cmd = securityStory[step].attack;
    if (typed.length < cmd.length) {
      const id = setTimeout(() => setTyped(cmd.slice(0, typed.length + 1)), 28);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setStep((s) => s + 1);
      setTyped("");
    }, 650);
    return () => clearTimeout(id);
  }, [inView, reduce, step, typed]);

  const shown = reduce && inView ? securityStory.length : step;
  const done = shown >= securityStory.length;

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-line bg-[#070807] font-mono text-[13px] leading-relaxed shadow-[0_30px_80px_-30px_rgba(61,220,132,0.3)] sm:text-sm">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-alert/80" />
        <span className="h-3 w-3 rounded-full bg-[#f5c451]/80" />
        <span className="h-3 w-3 rounded-full bg-droid/80" />
        <span className="ml-3 text-xs text-muted">attacker@lab ~ /samplepay-apk</span>
      </div>
      <div className="min-h-[330px] space-y-3 overflow-x-auto p-4 sm:p-5" aria-live="polite">
        {securityStory.slice(0, shown).map((l) => (
          <div key={l.attack}>
            <p className="whitespace-pre-wrap break-words"><span className="text-alert">$ </span>{l.attack}</p>
            <p className="text-droid">✓ blocked · <span className="text-fg/80">{l.result}</span></p>
          </div>
        ))}
        {!done && (
          <p className="whitespace-pre-wrap break-words">
            <span className="text-alert">$ </span>
            {typed}
            <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-fg" aria-hidden />
          </p>
        )}
        {done && (
          <p className="pt-2 text-muted">
            <span className="text-droid">5 / 5</span> attacks stopped. Keys never left the TEE.
            <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-fg" aria-hidden />
          </p>
        )}
      </div>
    </div>
  );
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/30 px-5 text-sm font-medium text-ink transition hover:bg-ink/10"
    >
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}

export function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: profile.timezone });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--"} IST</span>;
}

