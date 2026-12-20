import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Archive } from "@/components/Archive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected work and systems built by Soumik Kar: Clarify-AI, Maritime Oil Spill Detection, EquiScale, NLDB Engine, Enterprise Logistics Platform, and NXTGEN'26.",
};

export default function ProjectsPage() {
  const flagshipProjects = FLAGSHIP_PROJECTS.slice(0, 5);

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* Page Header */}
      <header className="mx-auto max-w-[1440px] px-[5%] pb-8 pt-12 sm:px-10 sm:pt-16 lg:px-[72px] xl:px-[96px]">
        <p className="type-mono-label text-[var(--accent)]">
          Engineering Portfolio · 2026
        </p>
        <h1 className="type-display mt-3 max-w-[16ch] text-[var(--fg)]">
          Projects &amp; Systems.
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--muted)] sm:text-[17px]">
          Production AI pipelines, distributed backends, and engineering
          experiments.
        </p>
      </header>

      {/* Band 1: 2-Column Flagship Case Studies */}
      <section
        aria-label="Flagship Case Studies"
        className="mx-auto max-w-[1440px] px-[5%] pb-16 pt-4 sm:px-10 sm:pb-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {flagshipProjects.map((project, index) => (
            <CaseStudyCard
              key={project.slug}
              project={project}
              className={index === 0 ? "lg:col-span-2" : ""}
            />
          ))}
        </div>
      </section>

      {/* Band 2: Filterable 6-Card Dynamic Notched Folder Index */}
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
