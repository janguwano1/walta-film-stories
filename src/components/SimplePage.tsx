import type { ReactNode } from "react";

const NAV = [
  ["HOME", "/"], ["ABOUT", "/about"], ["PROJECTS", "/projects"],
  ["UPDATES", "/updates"], ["GALLERY", "/gallery"], ["CONTACT", "/contact"],
] as const;

export type PageSection = { heading: string; body: ReactNode };

export function SimplePage({ title, intro, sections }: { title: string; intro: string; sections: PageSection[] }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-6 py-5 text-sm font-bold tracking-widest">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-accent">{label}</a>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-5xl font-serif uppercase text-accent">{title}</h1>
        <p className="mt-6 text-xl text-muted-foreground">{intro}</p>
        <div className="mt-14 grid gap-8">
          {sections.map(s => (
            <section key={s.heading} className="rounded-md border border-border bg-card p-8">
              <h2 className="text-2xl font-bold uppercase tracking-wide">{s.heading}</h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed text-muted-foreground">{s.body}</div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export const btn = "inline-block rounded-[5px] bg-accent px-6 py-3 font-bold uppercase text-accent-foreground hover:brightness-110";
