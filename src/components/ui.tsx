"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-12">
      <div>
        <p className="mb-3 flex items-center gap-2 text-sm text-droid">
          <span className="h-px w-6 bg-droid" aria-hidden />
          {kicker}
        </p>
        <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl">{title}</h2>
      </div>
      {children && <div className="max-w-xl text-lg text-muted">{children}</div>}
    </Reveal>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <li className="rounded-full border border-line px-3 py-1 text-sm text-muted">{children}</li>;
}

type IconName = "face" | "guide" | "shield" | "qr" | "mail" | "briefcase" | "code" | "user" | "phone" | "arrow" | "linkedin" | "github" | "download";

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, ReactNode> = {
    face: (<><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" {...p} /><circle cx="9.5" cy="10" r=".8" fill="currentColor" /><circle cx="14.5" cy="10" r=".8" fill="currentColor" /><path d="M9.5 15c1.4 1 3.6 1 5 0" {...p} /></>),
    guide: (<><rect x="6" y="2.5" width="12" height="19" rx="2.5" {...p} /><path d="M10 18.5h4M9.5 7.5h5M9.5 11h5" {...p} /></>),
    shield: (<><path d="M12 3 5 6v5.5c0 4.3 3 7.7 7 9.5 4-1.8 7-5.2 7-9.5V6z" {...p} /><path d="m9 12 2.2 2.2L15.5 10" {...p} /></>),
    qr: (<><rect x="3.5" y="3.5" width="6" height="6" rx="1" {...p} /><rect x="14.5" y="3.5" width="6" height="6" rx="1" {...p} /><rect x="3.5" y="14.5" width="6" height="6" rx="1" {...p} /><path d="M14.5 14.5h2.5v2.5M20.5 14.5v6h-6M17 20.5v-1" {...p} /></>),
    mail: (<><rect x="3" y="5" width="18" height="14" rx="2" {...p} /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" {...p} /></>),
    briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" {...p} /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18" {...p} /></>),
    code: (<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5l-3 14" {...p} />),
    user: (<><circle cx="12" cy="8.5" r="3.8" {...p} /><path d="M4.5 20c1.2-3.6 4-5.3 7.5-5.3s6.3 1.7 7.5 5.3" {...p} /></>),
    phone: (<path d="M6.6 3.8 9 3.3l1.7 4-1.9 1.4a11 11 0 0 0 6.5 6.5l1.4-1.9 4 1.7-.5 2.4a2 2 0 0 1-2 1.6C10.7 19 5 13.3 5 5.8a2 2 0 0 1 1.6-2z" {...p} />),
    arrow: (<path d="M5 12h14M13 6l6 6-6 6" {...p} />),
    linkedin: (<><rect x="3" y="3" width="18" height="18" rx="3" {...p} /><path d="M8 10.5V16M8 7.6v.1M12 16v-5.5M12 13c0-1.7 1-2.6 2.3-2.6S16 11.2 16 13v3" {...p} /></>),
    github: (<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" {...p} />),
    download: (<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" {...p} />),
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}
