import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { Stack } from "@/components/Stack";
import { Principles } from "@/components/Principles";

export const metadata: Metadata = {
  title: "Stack",
  description:
    "Languages, AI/ML frameworks, backend infrastructure, frontend tooling, and DevOps stack used by Soumik Kar.",
};

export default function StackPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="mx-auto max-w-[1440px] px-[5%] pb-6 pt-10 sm:px-10 sm:pt-14 lg:px-[72px] xl:px-[96px]">
        <p className="type-mono-label text-[var(--accent)]">
          Verified Engineering Inventory
        </p>
        <h1 className="mt-3 font-sans text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--fg)]">
          Technical stack.{" "}
          <span className="text-[var(--accent)]">Built to ship.</span>
        </h1>
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Production runtimes, guarded inference orchestration, relational and
          in-memory stores, and frontend primitives used across shipped systems.
        </p>
      </header>

      <Stack hideHeading />
      <div className="mt-4 w-full">
        <Principles />
      </div>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-[5%] text-xs text-[var(--muted)] sm:px-10 lg:px-[72px] xl:px-[96px]">
          <span className="font-mono">{PROFILE.footer}</span>
          <span className="font-mono">Press ⌘K or / to navigate</span>
        </div>
      </footer>
    </div>
  );
}
