import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";

// Styles for everything a blog post's Markdown turns into. Next.js requires this
// file for MDX in the App Router; it applies to every .mdx file in the project.

function Pre({ children }: { children?: ReactNode }) {
  // Fenced code blocks arrive as <pre><code className="language-kotlin">; show the language as a label.
  const lang = isValidElement<{ className?: string }>(children)
    ? children.props.className?.replace("language-", "")
    : undefined;
  return (
    <figure className="my-7 overflow-hidden rounded-xl border border-line bg-[#070807]">
      {lang && <figcaption className="border-b border-line px-4 py-2 font-mono text-xs text-muted">{lang}</figcaption>}
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-fg/90 sm:text-sm [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
        {children}
      </pre>
    </figure>
  );
}

function A({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  const cls = "text-droid underline decoration-droid/40 underline-offset-4 transition hover:decoration-droid";
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} className={cls} {...rest}>{children}</Link>;
  }
  return <a href={href} target="_blank" rel="noopener" className={cls} {...rest}>{children}</a>;
}

// A small green label above a heading, e.g. <Kicker>Act 1 · The setup</Kicker>
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 mt-14 flex items-center gap-2 font-mono text-sm text-droid">
      <span className="h-px w-6 bg-droid" aria-hidden />
      {children}
    </p>
  );
}

// A boxed aside, e.g. <Note>SamplePay is a made-up app.</Note>
export function Note({ children }: { children: ReactNode }) {
  return <div className="my-7 rounded-xl border border-line bg-ink-2 px-4 py-3 text-base text-muted [&_strong]:text-fg">{children}</div>;
}

const components: MDXComponents = {
  h2: (p) => <h2 className="mb-5 mt-14 scroll-mt-24 font-display text-3xl font-medium leading-tight tracking-tight text-balance text-fg md:text-4xl [p+&]:mt-0" {...p} />,
  h3: (p) => <h3 className="mb-3 mt-10 font-display text-2xl font-medium text-fg" {...p} />,
  p: (p) => <p className="my-5 text-lg leading-relaxed text-fg/85" {...p} />,
  ul: (p) => <ul className="my-5 list-disc space-y-3 pl-6 text-lg leading-relaxed text-fg/85 marker:text-droid" {...p} />,
  ol: (p) => <ol className="my-5 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-fg/85 marker:font-mono marker:text-droid" {...p} />,
  li: (p) => <li className="pl-1 [&>p]:my-0" {...p} />,
  strong: (p) => <strong className="font-medium text-fg" {...p} />,
  a: A,
  code: (p) => <code className="rounded bg-ink-3 px-1.5 py-0.5 font-mono text-[0.85em] text-fg" {...p} />,
  pre: Pre,
  blockquote: (p) => <blockquote className="my-7 border-l-2 border-droid pl-5 text-lg italic text-fg/80 [&>p]:my-2" {...p} />,
  hr: () => <hr className="my-14 border-line" />,
  table: (p) => (
    <div className="my-7 overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[560px] text-left text-base" {...p} />
    </div>
  ),
  thead: (p) => <thead className="bg-ink-2 text-sm text-muted" {...p} />,
  tr: (p) => <tr className="border-t border-line first:border-t-0" {...p} />,
  th: (p) => <th className="px-4 py-3 font-medium" {...p} />,
  td: (p) => <td className="px-4 py-3 text-fg/80 first:font-medium first:text-fg" {...p} />,
  Kicker,
  Note,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
