import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { AboutSection } from "@/components/AboutSection";
import { AboutCreativeTechnical } from "@/components/AboutCreativeTechnical";
import { AboutExtendedSections } from "@/components/AboutExtendedSections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, interests, B.Tech CSE academics (9.94 CGPA) at SRMIST, open-source work, and experience timeline of Soumik Kar.",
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
      <AboutCreativeTechnical />
      <AboutExtendedSections />

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-[5%] text-xs text-[var(--muted)] sm:px-10 lg:px-[72px] xl:px-[96px]">
          <span className="font-mono">{PROFILE.footer}</span>
          <span className="font-mono">Press ⌘K or / to navigate</span>
        </div>
      </footer>
    </div>
  );
}
