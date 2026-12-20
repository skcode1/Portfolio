import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { AboutSection } from "@/components/AboutSection";
import { Principles } from "@/components/Principles";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, B.Tech CSE academics (9.94 CGPA) at SRMIST, Oracle certifications, and engineering principles of Soumik Kar.",
};

export default function AboutPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="mx-auto max-w-[1440px] px-[5%] pb-10 pt-10 sm:px-10 sm:pt-14 lg:px-[72px] xl:px-[96px]">
        <p className="type-mono-label text-[var(--accent)]">
          Background &amp; Engineering Philosophy
        </p>
        <h1 className="mt-3 font-sans text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--fg)]">
          About <span className="text-[var(--accent)]">Soumik Kar.</span>
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          {PROFILE.heroSubheadline}
        </p>
      </header>

      <AboutSection showHeading={false} />
      <Principles />

      <section
        aria-label="Explore next"
        className="mx-auto max-w-[1440px] border-t border-[var(--line)] px-[5%] py-14 sm:px-10 lg:px-[72px] xl:px-[96px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[var(--muted)]">
            Explore shipped systems or review leadership &amp; engineering
            roles.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="sculpted-cta-pill group font-sans text-[14.5px] font-light tracking-[0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <span>Explore Projects</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 border-b border-[var(--fg)]/45 pb-0.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <span>View Experience</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-[5%] text-xs text-[var(--muted)] sm:px-10 lg:px-[72px] xl:px-[96px]">
          <span className="font-mono">{PROFILE.footer}</span>
          <span className="font-mono">Press ⌘K or / to navigate</span>
        </div>
      </footer>
    </div>
  );
}
