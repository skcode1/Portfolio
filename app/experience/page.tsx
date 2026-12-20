import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { Experience } from "@/components/Experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Chronological timeline of technical leadership, AI workshop facilitation, open-source mentorship, and community engineering roles held by Soumik Kar.",
};

export default function ExperiencePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="mx-auto max-w-[1440px] px-[5%] pb-6 pt-10 sm:px-10 sm:pt-14 lg:px-[72px] xl:px-[96px]">
        <p className="type-mono-label text-[var(--accent)]">
          Roles, Mentorship &amp; Technical Facilitation
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="font-sans text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--fg)]">
            Experience &amp;{" "}
            <span className="text-[var(--accent)]">leadership.</span>
          </h1>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 border-b border-[var(--fg)]/45 pb-0.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            <span>Download Resume (PDF)</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Seven chronological roles spanning IEEE Systems, Microsoft Learn
          workshops, open-source winter mentorship, and campus technical leads.
        </p>
      </header>

      <Experience hideHeading />

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-[5%] text-xs text-[var(--muted)] sm:px-10 lg:px-[72px] xl:px-[96px]">
          <span className="font-mono">{PROFILE.footer}</span>
          <span className="font-mono">Press ⌘K or / to navigate</span>
        </div>
      </footer>
    </div>
  );
}
