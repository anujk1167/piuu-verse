# Anuj Kumar · Portfolio

Personal portfolio site: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit content

Almost everything you'd change lives in **`src/data/profile.ts`**: name, summary, links, stats, services, projects, experience, skills and the security-terminal lines.

- Add your GitHub URL in `profile.github` to show the GitHub button.
- Add `repo` / `demo` links to the side projects to show "Code" and "Live demo" buttons.
- Add a Cal.com (or similar) link in `profile.bookCall` to show a "Book a call" button.
- Replace `public/Anuj-Kumar-Resume.pdf` with your latest resume (keep the name, or update `profile.resume`).
- Set `profile.siteUrl` to your real domain once it's live (used for SEO tags).

## Build

```bash
npm run build      # normal production build (use this for Vercel)
npm run export     # fully static site in ./out for any static host (Netlify, GitHub Pages, S3...)
npm run lint
```

## Deploy (when you're ready)

- **Vercel (easiest):** push this folder to a GitHub repo, import it at vercel.com, click Deploy.
- **Static host:** run `npm run export` and upload the `out/` folder.
- **Free domain:** request `yourname.is-a.dev` at https://github.com/is-a-dev/register, or buy a `.dev` domain.

## Structure

```
src/app/layout.tsx        fonts, SEO metadata, JSON-LD
src/app/page.tsx          section order
src/components/Phone.tsx  interactive phone in the hero
src/components/Interactive.tsx  services expander, security terminal, copy email, clock
src/components/Sections.tsx     all page sections
src/components/ui.tsx     Reveal animation, headings, icons
src/data/profile.ts       all content
```
