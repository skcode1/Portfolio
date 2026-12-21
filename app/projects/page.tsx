import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { ProjectsEditorialBand } from "@/components/ProjectsEditorialBand";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Archive } from "@/components/Archive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work and systems built by Soumik Kar: Clarify-AI, Clarify-AI MCP, VIREX LOGI, VoxPay, EquiScale, NLDB Engine, Maritime Oil Spill Detection, and VIREX LOGI Hardened Multi-Portal.",
};

export default function ProjectsPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Top Editorial Header + 2-Grid Outcome Comparison + Alternating Ledger */}
      <ProjectsEditorialBand />

      {/* Interactive 6-Card Dynamic Notched Folder Grid */}
      <ProjectsSection />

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
