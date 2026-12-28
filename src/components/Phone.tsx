"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { experience, profile, projects, skills, stats } from "@/data/profile";
import { Icon } from "./ui";

type AppId = "about" | "work" | "faceauth" | "aadhaar" | "guide" | "qr" | "jiothings" | "skills" | "contact";
// `project` is a project id from src/data/profile.ts; that app's screen shows the project.
type App = { id: AppId; label: string; icon: Parameters<typeof Icon>[0]["name"]; tint: string; target: string; project?: string };

const apps: App[] = ([
  { id: "about", label: "About", icon: "user", tint: "bg-[#2b3a2f]", target: "#about" },
  { id: "work", label: "Experience", icon: "briefcase", tint: "bg-[#24324a]", target: "#experience" },
  { id: "faceauth", label: "FaceAuth", icon: "face", tint: "bg-droid-deep", target: "#work", project: "faceauth" },
  { id: "aadhaar", label: "Aadhaar", icon: "shield", tint: "bg-[#4a2b3d]", target: "#work", project: "aadhaar-hardening" },
  { id: "guide", label: "PhoneGuide", icon: "guide", tint: "bg-[#4a3f24]", target: "#work", project: "jiophoneguide" },
  { id: "qr", label: "QR Order", icon: "qr", tint: "bg-[#3a2b4a]", target: "#work", project: "qr-ordering" },
  { id: "jiothings", label: "JioThings", icon: "phone", tint: "bg-[#24414a]", target: "#work", project: "jiothings" },
  { id: "skills", label: "Skills", icon: "code", tint: "bg-[#3a3a3a]", target: "#skills" },
  // An app whose project was removed from profile.ts is left off the home screen instead of crashing it.
] as App[]).filter((a) => !a.project || projects.some((p) => p.id === a.project));

function useClock(tz: string) {
  const [t, setT] = useState<string>("--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return t;
}

function Screen({ app }: { app: App }) {
  const id = app.id;
  const p = app.project ? projects.find((x) => x.id === app.project) : undefined;
  if (p) {
    return (
      <div className="space-y-3">
        <p className="text-xs text-droid">{p.org} · {p.platform}</p>
        <h3 className="font-display text-xl leading-tight">{p.name}</h3>
        <p className="text-[13px] leading-snug text-muted">{p.problem}</p>
        <ul className="space-y-2 text-[13px] leading-snug">
          {p.built.slice(0, 2).map((b) => (
            <li key={b} className="rounded-lg bg-ink-3 p-2.5">{b}</li>
          ))}
        </ul>
      </div>
    );
  }
  if (id === "work")
    return (
      <div className="space-y-3">
        <h3 className="font-display text-xl">Experience</h3>
        {experience.slice(0, 2).map((j) => (
          <div key={j.org} className="rounded-lg bg-ink-3 p-3">
            <p className="text-xs text-droid">{j.from} – {j.to}</p>
            <p className="font-medium">{j.org}</p>
            <p className="text-[13px] text-muted">{j.role}</p>
          </div>
        ))}
      </div>
    );
  if (id === "skills")
    return (
      <div className="space-y-3">
        <h3 className="font-display text-xl">Skills</h3>
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 4).flatMap((g) => g.items.slice(0, 4)).map((s) => (
            <span key={s} className="rounded-full bg-ink-3 px-2.5 py-1 text-xs">{s}</span>
          ))}
        </div>
      </div>
    );
  return (
    <div className="space-y-3">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-droid font-display text-xl font-semibold text-ink">AK</div>
      <h3 className="font-display text-xl">{profile.name}</h3>
      <p className="text-[13px] leading-snug text-muted">{profile.summary}</p>
      <p className="text-xs text-droid">{profile.location}</p>
    </div>
  );
}

export default function Phone() {
  const [open, setOpen] = useState<App | null>(null);
  const time = useClock(profile.timezone);
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-[min(300px,82vw)] lg:mr-0" data-cursor-zone="phone">
      <div className="glow pointer-events-none absolute -inset-16 -z-10" aria-hidden />
      <div className="relative aspect-[9/19] rounded-[44px] border border-[#2f342f] bg-gradient-to-b from-[#1b1f1b] to-[#0e100e] p-[10px] shadow-[0_30px_80px_-20px_rgba(61,220,132,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <span className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-[#2f342f]" aria-hidden />
        <span className="absolute -right-[3px] top-48 h-8 w-[3px] rounded-r bg-[#2f342f]" aria-hidden />
        <div className="relative flex h-full flex-col overflow-hidden rounded-[36px] bg-ink">
          <Image
            src="/anuj.jpg"
            alt={`${profile.name}, phone wallpaper`}
            fill
            priority
            sizes="300px"
            className="pointer-events-none object-cover object-[50%_40%]"
          />
          <div
            className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${open ? "bg-ink/90" : "bg-gradient-to-b from-black/55 via-black/10 to-black/70"}`}
            aria-hidden
          />
          <div className="relative z-10 flex items-center justify-between px-6 pt-3 text-xs text-fg/90">
            <span className="tabular-nums">{time}</span>
            <span className="h-4 w-4 rounded-full bg-black ring-1 ring-white/10" aria-hidden />
            <span className="flex items-center gap-1" aria-hidden>
              <svg viewBox="0 0 16 12" className="h-3 w-4"><path d="M1 11h2V8H1zm4 0h2V6H5zm4 0h2V3H9zm4 0h2V1h-2z" fill="currentColor" /></svg>
              <span className="inline-block h-2.5 w-5 rounded-[3px] border border-current p-[1px]"><span className="block h-full w-3/4 rounded-[1px] bg-droid" /></span>
            </span>
          </div>

          <div className="relative z-10 flex-1 px-4 pt-4">
            <AnimatePresence mode="wait" initial={false}>
              {!open ? (
                <motion.div key="home" initial={reduce ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.22 }}>
                  <div className="mb-5 px-2">
                    <p className="font-display text-5xl font-light tabular-nums tracking-tight">{time}</p>
                    <p className="text-sm text-muted">Bengaluru · tap an app</p>
                  </div>
                  <ul className="grid grid-cols-4 gap-x-2 gap-y-4">
                    {apps.map((a, i) => (
                      <motion.li key={a.id} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                        <button type="button" onClick={() => setOpen(a)} className="group flex w-full flex-col items-center gap-1.5">
                          <span className={`grid h-12 w-12 place-items-center rounded-2xl ${a.tint} text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition group-hover:-translate-y-0.5 group-active:scale-95`}>
                            <Icon name={a.icon} className="h-6 w-6" />
                          </span>
                          <span className="text-[11px] leading-tight text-fg/85">{a.label}</span>
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {stats.slice(0, 2).map((st) => (
                      <div key={st.label} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <p className="font-display text-2xl leading-none text-droid">{st.value}</p>
                        <p className="mt-1 text-[11px] leading-tight text-fg/75">{st.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
                    <p className="text-[11px] text-droid">Now</p>
                    <p className="text-sm leading-tight">{profile.now.role} · {profile.now.org}</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div key={open.id} className="flex h-full flex-col" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.25 }}>
                  <div className="flex-1 overflow-y-auto pb-2">
                    <Screen app={open} />
                  </div>
                  <div className="flex gap-2 pb-4 pt-2">
                    <button type="button" onClick={() => setOpen(null)} className="h-11 flex-1 rounded-xl border border-line text-sm">Back</button>
                    <a href={open.target} className="grid h-11 flex-1 place-items-center rounded-xl bg-droid text-sm font-medium text-ink">Read more</a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button type="button" aria-label="Home" onClick={() => setOpen(null)} className="relative z-10 mx-auto mb-2 h-1 w-24 rounded-full bg-fg/60" />
        </div>
      </div>
    </div>
  );
}
