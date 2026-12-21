"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Cpu,
  GitBranch,
  Layers,
} from "lucide-react";
import {
  ACCURACY_CHECKLIST,
  ADDITIONAL_NOTEBOOK_PROJECTS,
  ARCHITECTURE_PROJECTS,
  SHARED_PRESENTATION_PATTERN,
  type ArchitectureProject,
} from "@/data/architecturePortfolio";
import { PROJECT_DETAILS_EXTRA } from "@/data/projectDetailsExtra";
import { MermaidDiagram } from "@/components/technical/MermaidDiagram";
import { TechLogoBadge } from "@/components/technical/TechLogoBadge";
import { ClarifyAiSim } from "@/components/technical/simulations/ClarifyAiSim";
import { ClarifyMcpSim } from "@/components/technical/simulations/ClarifyMcpSim";
import { VirexLogiHardenedSim } from "@/components/technical/simulations/VirexLogiHardenedSim";
import { VoxPaySim } from "@/components/technical/simulations/VoxPaySim";
import { EquiScaleSim } from "@/components/technical/simulations/EquiScaleSim";
import { NldbEngineSim } from "@/components/technical/simulations/NldbEngineSim";
import { MaritimeSim } from "@/components/technical/simulations/MaritimeSim";
import { PlagiarismCheckerSim } from "@/components/technical/simulations/PlagiarismCheckerSim";

type ViewTab = "stack" | "architecture" | "simulation";

function renderSimulation(id: ArchitectureProject["id"]) {
  switch (id) {
    case "clarify-ai":
      return <ClarifyAiSim />;
    case "clarify-ai-mcp":
      return <ClarifyMcpSim />;
    case "virex-logi":
      return <VirexLogiHardenedSim />;
    case "voxpay":
      return <VoxPaySim />;
    case "equiscale":
      return <EquiScaleSim />;
    case "nldb-engine":
      return <NldbEngineSim />;
    case "maritime-oil-spill":
      return <MaritimeSim />;
    case "plagiarism-checker":
      return <PlagiarismCheckerSim />;
  }
}

export function TechnicalSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<ArchitectureProject["id"]>("clarify-ai");
  const [activeTab, setActiveTab] = useState<ViewTab>("stack");
  const [footerOpen, setFooterOpen] = useState(false);

  const project =
    ARCHITECTURE_PROJECTS.find((p) => p.id === selectedId) ??
    ARCHITECTURE_PROJECTS[0];
  const extra = PROJECT_DETAILS_EXTRA[project.id];

  return (
    <div className="flex flex-col gap-5">
      {/* Project Selector Strip (01–08) */}
      <div
        role="tablist"
        aria-label="Technical architecture projects"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {ARCHITECTURE_PROJECTS.map((item) => {
          const active = item.id === project.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={`group flex shrink-0 items-center gap-2 rounded-[8px] border px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--fg)]"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold ${
                  active
                    ? "text-[#5A3A22] dark:text-[#C89B74]"
                    : "text-[var(--muted)]"
                }`}
              >
                {item.number}
              </span>
              <span className="whitespace-nowrap font-sans text-xs font-medium">
                {item.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Active Project Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: shouldReduceMotion ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
        >
          {/* Minimal Clean Header: Title Left + GitHub ↗ Right */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
            <h3 className="text-[clamp(1.65rem,3vw,2.25rem)] font-semibold tracking-tight text-[#1A1918] dark:text-[#F4F4F5]">
              {project.title}
            </h3>

            <a
              href={extra.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#5A3A22]/25 px-3.5 py-2 font-mono text-[12px] text-[#1A1918] transition-colors hover:border-[#5A3A22] hover:bg-[#5A3A22]/5 dark:border-white/15 dark:text-[#F4F4F5] dark:hover:border-[#C89B74] dark:hover:bg-white/5"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* 3-Tab Switcher: Stack & Contributions | Architecture (N) | Simulation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Project view tabs"
              className="inline-flex rounded-[8px] border border-[var(--line-strong)] bg-[var(--bg)] p-1"
            >
              {(
                [
                  { id: "stack", label: "Stack & Contributions", icon: Layers },
                  {
                    id: "architecture",
                    label: `Architecture (${project.diagrams.length})`,
                    icon: GitBranch,
                  },
                  { id: "simulation", label: "Simulation", icon: Cpu },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${activeTab}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.18 }}
            >
              {activeTab === "stack" && (
                <div className="flex flex-col gap-6">
                  {/* Stack & Skills with Official Logos */}
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                      Stack &amp; Skills
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {project.stack.map((tech) => (
                        <TechLogoBadge key={tech} label={tech} />
                      ))}
                    </div>
                  </div>

                  {/* My Work & Contributions */}
                  <div className="rounded-[12px] border border-[var(--line)] bg-[var(--bg)] p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                      My Work &amp; Contributions
                    </h4>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {extra.contributions.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5A3A22] dark:bg-[#C89B74]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "architecture" && (
                <div className="flex flex-col gap-5">
                  {project.diagrams.map((diagram) => (
                    <MermaidDiagram
                      key={diagram.id}
                      title={diagram.title}
                      caption={diagram.caption}
                      kind={diagram.kind}
                      code={diagram.code}
                    />
                  ))}
                </div>
              )}

              {activeTab === "simulation" && renderSimulation(project.id)}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Collapsible Reference Footer */}
      <div className="overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--surface)]">
        <button
          type="button"
          onClick={() => setFooterOpen((v) => !v)}
          aria-expanded={footerOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[var(--surface-hover)]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
            Reference · Shared Pattern, Additional Notebook Projects &amp; Accuracy Checklist
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--muted)] transition-transform ${
              footerOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {footerOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.22 }}
              className="overflow-hidden border-t border-[var(--line)]"
            >
              <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-3">
                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                    Shared Presentation Pattern
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-xs text-[var(--muted)]">
                    {SHARED_PRESENTATION_PATTERN.map((line) => (
                      <li key={line} className="leading-relaxed">
                        • {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                    Additional Notebook Projects
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-xs text-[var(--muted)]">
                    {ADDITIONAL_NOTEBOOK_PROJECTS.map((item) => (
                      <li key={item.title} className="leading-relaxed">
                        <span className="font-semibold text-[var(--fg)]">
                          {item.title}:
                        </span>{" "}
                        {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                    Accuracy Checklist
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-xs text-[var(--muted)]">
                    {ACCURACY_CHECKLIST.map((line) => (
                      <li key={line} className="leading-relaxed">
                        ✓ {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
