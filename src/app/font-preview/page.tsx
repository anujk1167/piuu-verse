// TEMPORARY: font comparison page at /font-preview. Not linked from the site and hidden from search engines.
// Delete this folder (src/app/font-preview) once you've picked a font.
import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Manrope,
  Space_Grotesk,
} from "next/font/google";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "Font preview", robots: { index: false, follow: false } };

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin"] });
const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"] });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"] });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"] });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400" });
const manrope = Manrope({ subsets: ["latin"] });

type Font = { style: { fontFamily: string } };
const options: { id: string; name: string; note: string; display: Font; body: Font; mono: Font; displayWeight?: number }[] = [
  { id: "current", name: "1 · Current: Space Grotesk + Inter + JetBrains Mono", note: "What the site uses today. Techy, slightly quirky.", display: spaceGrotesk, body: inter, mono: jetbrains },
  { id: "geist", name: "2 · Geist + Geist Mono", note: "One consistent family. Clean, modern, very Next.js.", display: geist, body: geist, mono: geistMono, displayWeight: 600 },
  { id: "bricolage", name: "3 · Bricolage Grotesque + Inter + JetBrains Mono", note: "Recommended upgrade: characterful headings, same readable body.", display: bricolage, body: inter, mono: jetbrains, displayWeight: 600 },
  { id: "plex", name: "4 · IBM Plex Sans + IBM Plex Mono", note: "Engineering and enterprise. Serious, trustworthy.", display: plexSans, body: plexSans, mono: plexMono, displayWeight: 600 },
  { id: "instrument", name: "5 · Instrument Serif + Inter + JetBrains Mono", note: "Editorial and premium. Serif headings only.", display: instrument, body: inter, mono: jetbrains, displayWeight: 400 },
  { id: "manrope", name: "6 · Manrope + JetBrains Mono", note: "Friendly and rounded, app-like.", display: manrope, body: manrope, mono: jetbrains, displayWeight: 700 },
];

export default function FontPreview() {
  return (
    <main className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-sm sm:px-6 lg:px-10">
          <span className="font-medium text-droid">Font preview</span>
          {options.map((o) => (
            <a key={o.id} href={`#${o.id}`} className="text-muted hover:text-fg">{o.name.split(":")[0].split(" + ")[0]}</a>
          ))}
        </div>
      </header>

      {options.map((o) => (
        <section key={o.id} id={o.id} className="scroll-mt-14 border-b border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10" style={o.body.style}>
            <p className="mb-8 rounded-lg border border-line bg-ink-2 px-4 py-2 text-sm text-muted">
              <strong className="text-fg">{o.name}</strong> · {o.note}
            </p>

            {/* Hero */}
            <h1 className="text-[clamp(44px,7vw,84px)] leading-[0.98] tracking-[-0.03em]" style={{ ...o.display.style, fontWeight: o.displayWeight ?? 500 }}>
              {profile.name}
            </h1>
            <p className="mt-3 text-[clamp(24px,3.4vw,40px)] leading-tight tracking-tight text-muted" style={{ ...o.display.style, fontWeight: 400 }}>
              {profile.title}, <span className="text-fg">I build mobile apps that are secure, fast, reliable and hard to break.</span>
            </p>
            <p className="mt-6 max-w-xl text-lg text-muted">{profile.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex min-h-12 items-center rounded-full bg-droid px-6 font-medium text-ink">See projects →</span>
              <span className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-medium">Let&apos;s talk</span>
            </div>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {/* Section title + project card */}
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm text-droid"><span className="h-px w-6 bg-droid" />Selected work</p>
                <h2 className="text-4xl leading-[1.05] tracking-tight md:text-5xl" style={{ ...o.display.style, fontWeight: o.displayWeight ?? 500 }}>
                  Shipped at national scale
                </h2>
                <div className="mt-6 rounded-2xl border border-line bg-ink-2 p-6">
                  <p className="text-sm text-droid">UIDAI · Android SDK · Kotlin + C++</p>
                  <h3 className="mt-2 text-2xl" style={{ ...o.display.style, fontWeight: o.displayWeight ?? 500 }}>Aadhaar FaceAuth SDK</h3>
                  <p className="mt-2 text-muted">A secure Android SDK for Aadhaar face authentication, simple for citizens to use and built to resist spoofing and tampering.</p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-sm text-muted">
                    {["Kotlin", "C++ / JNI", "Keystore TEE", "Liveness"].map((t) => <li key={t} className="rounded-full border border-line px-3 py-1">{t}</li>)}
                  </ul>
                </div>
              </div>

              {/* Terminal + code */}
              <div>
                <div className="overflow-hidden rounded-2xl border border-line bg-[#070807] text-sm leading-relaxed" style={o.mono.style}>
                  <div className="border-b border-line px-4 py-3 text-xs text-muted">attacker@lab ~ /samplepay-apk</div>
                  <div className="space-y-3 p-5">
                    <div><p><span className="text-alert">$ </span>jadx -d out samplepay.apk</p><p className="text-droid">✓ blocked · <span className="text-fg/80">strings encrypted · control flow flattened</span></p></div>
                    <div><p><span className="text-alert">$ </span>frida -U -f com.example.samplepay -l hook_root.js</p><p className="text-droid">✓ blocked · <span className="text-fg/80">RASP: instrumentation detected</span></p></div>
                  </div>
                </div>
                <p className="mt-6 text-lg leading-relaxed text-fg/85">
                  An APK is just a zip file. JADX turns the <code className="rounded bg-ink-3 px-1.5 py-0.5 text-[0.85em]" style={o.mono.style}>classes.dex</code> inside it back into Java that is almost readable, in seconds. Performance, reliability and security are built in from the start.
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
