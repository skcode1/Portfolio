import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Archive } from "@/components/Archive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work and systems built by Soumik Kar: Clarify-AI, Maritime Oil Spill Detection, EquiScale, NLDB Engine, Enterprise Logistics Platform, and NXTGEN'26.",
};

export default function ProjectsPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Page Header */}
      <header className="mx-auto max-w-[1440px] px-[5%] pb-8 pt-12 sm:px-10 sm:pt-16 lg:px-[72px] xl:px-[96px]">
        <p className="type-mono-label text-[var(--accent)]">
          Engineering Portfolio · 2026
        </p>
        <h1 className="type-display mt-3 max-w-[16ch] text-[var(--fg)]">
          Selected Work &amp; Systems.
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Local-first ONNX inference packages, geospatial SAR pipelines,
          closed-form actuarial insurance engines, cryptographic SQL guardrails,
          and full-stack supply-chain platforms.
        </p>
      </header>

      {/* Filterable 6-Card Dynamic Notched Folder Grid */}
      <ProjectsSection mode="index" />

      {/* Lighter Engineering Archive List */}
      <div className="border-t border-[var(--line)]">
        <Archive />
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
