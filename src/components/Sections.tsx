import { experience, marquee, process, profile, projects, skills, stats, type Project } from "@/data/profile";
import Phone from "./Phone";
import VisitCounter from "./VisitCounter";
import { CopyEmail, LocalTime, Services, Terminal } from "./Interactive";
import { Icon, Reveal, SectionHead, Tag } from "./ui";

const wrap = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className={`${wrap} relative grid items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 lg:pb-24`}>
        <Reveal>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-3 py-1.5 text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-droid opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-droid" />
            </span>
            Open to full-time roles and freelance projects
          </p>
          <h1 className="font-display text-[clamp(44px,7vw,84px)] font-medium leading-[0.98] tracking-[-0.03em]">
            {profile.name}
            <span className="mt-3 block text-[clamp(26px,3.6vw,44px)] font-normal leading-tight tracking-tight text-muted">
              {profile.title}. <span className="text-fg">I build Android apps that are fast and hard to break.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-droid px-6 font-medium text-ink transition hover:brightness-110">
              View my work <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-medium transition hover:border-fg/40">
              Contact me
            </a>
            <a href={profile.resume} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-medium text-muted transition hover:text-fg">
              <Icon name="download" className="h-4 w-4" /> Resume
            </a>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-1 gap-3 border-t border-line pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Now</dt>
              <dd>{profile.now.role} at {profile.now.org}</dd>
            </div>
            <div>
              <dt className="text-muted">Based in</dt>
              <dd>{profile.location} · <LocalTime /></dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.15}>
          <Phone />
        </Reveal>
      </div>
      <div className="relative border-y border-line bg-ink-2 py-4" aria-label="Core technologies">
        <div className="flex w-max marquee gap-10 whitespace-nowrap font-display text-xl text-muted">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10" aria-hidden={i >= marquee.length}>
              {m}
              <span className="h-1.5 w-1.5 rounded-full bg-droid" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className={`${wrap} py-20 md:py-28`}>
      <SectionHead kicker="Who I am" title="Mobile engineer with a security mindset">
        3+ years across two of India&apos;s largest digital platforms, from JioPhone OS to Aadhaar.
      </SectionHead>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-fg/85">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {stats.map((s) => (
              <li key={s.label} className="bg-ink-2 p-6">
                <p className="font-display text-[clamp(36px,5vw,56px)] font-medium leading-none tracking-tight text-droid">{s.value}</p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="border-y border-line bg-ink-2/40 py-20 md:py-28">
      <div className={wrap}>
        <SectionHead kicker="What I do" title="Ways I can help your product">
          For teams hiring and for clients who need an app built, secured or rescued.
        </SectionHead>
        <Services />
      </div>
    </section>
  );
}

function ProjectCard({ p, i, featured = false }: { p: Project; i: number; featured?: boolean }) {
  return (
    <Reveal delay={(i % 2) * 0.08} className={featured ? "md:col-span-2" : ""}>
      <article className={`group flex h-full flex-col rounded-2xl border border-line bg-ink-2 p-6 transition-colors hover:border-droid/40 md:p-8 ${featured ? "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-10" : ""}`}>
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-droid/10 text-droid">
              <Icon name={p.icon} className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm text-droid">{p.org}</p>
              <p className="text-sm text-muted">{p.platform}</p>
            </div>
          </div>
          <h3 className="mb-3 font-display text-2xl font-medium md:text-3xl">{p.name}</h3>
          <p className="mb-5 text-muted">{p.problem}</p>
          {p.impact && <p className="mb-5 border-l-2 border-droid pl-4 text-fg/90">{p.impact}</p>}
        </div>
        <div className="flex flex-col">
          <ul className="mb-6 space-y-3 text-[15px] leading-relaxed text-fg/85">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-droid" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-auto flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </ul>
          {(p.repo || p.demo) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {p.demo && <a href={p.demo} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-droid px-5 text-sm font-medium text-ink">Live demo <Icon name="arrow" className="h-4 w-4" /></a>}
              {p.repo && <a href={p.repo} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm"><Icon name="github" className="h-4 w-4" /> Code</a>}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const pro = projects.filter((p) => p.kind === "professional");
  const side = projects.filter((p) => p.kind === "side");
  return (
    <section id="work" className={`${wrap} py-20 md:py-28`}>
      <SectionHead kicker="Selected work" title="Shipped at national scale">
        Professional work is described, not shown: the code belongs to UIDAI and Jio.
      </SectionHead>
      <div className="grid gap-5 md:grid-cols-2">
        {pro.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} featured={i === 0 || (i === pro.length - 1 && i % 2 === 1)} />
        ))}
      </div>
      <Reveal className="mb-8 mt-16 flex items-end justify-between gap-4 border-t border-line pt-10">
        <h3 className="font-display text-3xl font-medium">Side projects</h3>
        <p className="max-w-sm text-right text-sm text-muted">Full-stack builds outside work, in Next.js and Go.</p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        {side.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i + 1} />
        ))}
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section id="security" className="relative overflow-hidden border-y border-line bg-ink-2/40 py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]`}>
        <Reveal>
          <p className="mb-3 flex items-center gap-2 text-sm text-droid"><span className="h-px w-6 bg-droid" aria-hidden />Security story</p>
          <h2 className="mb-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl">The Java checks fell in minutes. So I moved them.</h2>
          <p className="mb-6 text-lg text-muted">
            A JADX audit of the Aadhaar app showed root detection could be bypassed by anyone with a laptop. I rebuilt the defences in native C++, put the keys in the hardware TEE and added runtime protection.
          </p>
          <ol className="space-y-3">
            {["Sensitive logic moved to NDK .so binaries", "Keys generated and kept in Keystore TEE", "RASP flags Frida and Xposed at runtime", "Nonces stop replayed PID blocks"].map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-droid/50 font-mono text-xs text-droid">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={`${wrap} py-20 md:py-28`}>
      <SectionHead kicker="Experience" title="Three years, two national platforms" />
      <ol className="relative border-l border-line pl-8 md:ml-4">
        {experience.map((j, i) => (
          <li key={j.org} className="relative pb-12 last:pb-0">
            <span className={`absolute -left-[41px] top-1.5 grid h-5 w-5 place-items-center rounded-full border ${i === 0 ? "border-droid bg-droid/20" : "border-line bg-ink"}`} aria-hidden>
              <span className={`h-2 w-2 rounded-full ${i === 0 ? "bg-droid" : "bg-muted"}`} />
            </span>
            <Reveal className="grid gap-3 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
              <p className="whitespace-nowrap pt-1 text-sm text-droid">{j.from} – {j.to}</p>
              <div>
                <h3 className="font-display text-2xl font-medium">{j.role}</h3>
                <p className="mb-4 text-muted">{j.org} · {j.place}</p>
                <ul className="mb-4 space-y-2 text-fg/85">
                  {j.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-droid/70" aria-hidden />{p}</li>
                  ))}
                </ul>
                {j.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2">{j.tags.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Process() {
  return (
    <section className="border-y border-line bg-ink-2/40 py-20 md:py-28">
      <div className={wrap}>
        <SectionHead kicker="How I build" title="From threat model to Play Store" />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {process.map((s, i) => (
            <li key={s.title} className="bg-ink-2 p-6">
              <p className="mb-6 font-mono text-sm text-droid">step {i + 1}</p>
              <h3 className="mb-2 font-display text-xl font-medium">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className={`${wrap} py-20 md:py-28`}>
      <SectionHead kicker="Toolbox" title="Technologies I work with" />
      <div className="divide-y divide-line border-y border-line">
        {skills.map((g) => (
          <Reveal key={g.group} className="grid gap-3 py-5 md:grid-cols-[220px_minmax(0,1fr)] md:items-center md:gap-10">
            <h3 className="font-display text-lg text-fg">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-droid text-ink">
      <div className={`${wrap} grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end`}>
        <div>
          <h2 className="font-display text-[clamp(40px,6vw,72px)] font-medium leading-[1] tracking-[-0.03em] text-balance">Have an app to build or secure?</h2>
          <p className="mt-5 max-w-xl text-lg text-ink/75">
            Hiring for a mobile role, or need a freelance Android, Flutter or app-security engineer? Email is the fastest way to reach me.
          </p>
        </div>
        <div className="space-y-4">
          <a href={`mailto:${profile.email}`} className="block break-all font-display text-2xl font-medium underline decoration-ink/30 underline-offset-8 hover:decoration-ink md:text-3xl">
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}?subject=Hello%20Anuj`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-fg">
              <Icon name="mail" className="h-4 w-4" /> Email me
            </a>
            <CopyEmail />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={profile.linkedin} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/30 px-5 text-sm font-medium hover:bg-ink/10">
              <Icon name="linkedin" className="h-4 w-4" /> LinkedIn
            </a>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/30 px-5 text-sm font-medium hover:bg-ink/10">
                <Icon name="github" className="h-4 w-4" /> GitHub
              </a>
            )}
            <a href={profile.resume} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/30 px-5 text-sm font-medium hover:bg-ink/10">
              <Icon name="download" className="h-4 w-4" /> Resume
            </a>
            {profile.bookCall && (
              <a href={profile.bookCall} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/30 px-5 text-sm font-medium hover:bg-ink/10">Book a call</a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted`}>
        <p>© 2026 {profile.name} · {profile.location}</p>
        <p>Built with Next.js, Tailwind CSS and Framer Motion</p>
        <VisitCounter />
        <a href="#top" className="hover:text-fg">Back to top ↑</a>
      </div>
    </footer>
  );
}
