import type { Metadata } from "next";
import { ProjectsEditorialBand } from "@/components/ProjectsEditorialBand";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Archive } from "@/components/Archive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work and systems built by Soumik Kar: Clarify-AI, Clarify-AI MCP, VIREX LOGI, VoxPay, EquiScale, NLDB Engine, Maritime Oil Spill Detection, and Plagiarism Checker (LCS).",
};

export default function ProjectsPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Top Editorial Header + 2-Grid Outcome Comparison + Alternating Ledger */}
      <ProjectsEditorialBand />

      {/* Interactive 6-Card Dynamic Notched Folder Grid */}
      <ProjectsSection />

      {/* Lighter Engineering Archive List */}
      <div>
        <Archive />
      </div>
    </div>
  );
}
