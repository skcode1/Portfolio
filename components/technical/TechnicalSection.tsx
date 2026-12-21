"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  Cpu,
  FileText,
  GitBranch,
  ShieldAlert,
} from "lucide-react";
import {
  ACCURACY_CHECKLIST,
  ADDITIONAL_NOTEBOOK_PROJECTS,
  ARCHITECTURE_LAYERS,
  ARCHITECTURE_PROJECTS,
  LAYER_MAP,
  SHARED_PRESENTATION_PATTERN,
  type ArchitectureProject,
} from "@/data/architecturePortfolio";
import { MermaidDiagram } from "@/components/technical/MermaidDiagram";
import { ClarifyAiSim } from "@/components/technical/simulations/ClarifyAiSim";
import { ClarifyMcpSim } from "@/components/technical/simulations/ClarifyMcpSim";
import { VirexLogiSim } from "@/components/technical/simulations/VirexLogiSim";
import { VoxPaySim } from "@/components/technical/simulations/VoxPaySim";
import { EquiScaleSim } from "@/components/technical/simulations/EquiScaleSim";
import { NldbEngineSim } from "@/components/technical/simulations/NldbEngineSim";
import { MaritimeSim } from "@/components/technical/simulations/MaritimeSim";
import { VirexLogiHardenedSim } from "@/components/technical/simulations/VirexLogiHardenedSim";

type ViewTab = "overview" | "architecture" | "simulation";

function renderSimulation(id: ArchitectureProject["id"]) {
  switch (id) {
    case "clarify-ai":
      return <ClarifyAiSim />;
    case "clarify-ai-mcp":
      return <ClarifyMcpSim />;
    case "virex-logi":
      return <VirexLogiSim />;
    case "voxpay":
      return <VoxPaySim />;
    case "equiscale":
      return <EquiScaleSim />;
    case "nldb-engine":
      return <NldbEngineSim />;
    case "maritime-oil-spill":
      return <MaritimeSim />;
    case "virex-logi-v2":
      return <VirexLogiHardenedSim />;
  }
}

export function TechnicalSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<ArchitectureProject["id"]>("clarify-ai");
  const [activeTab, setActiveTab] = useState<ViewTab>("overview");
  const [footerOpen, setFooterOpen] = useState(false);

  const project =
    ARCHITECTURE_PROJECTS.find((p) => p.id === selectedId) ??
    ARCHITECTURE_PROJECTS[0];

  const handleSelectProject = (id: ArchitectureProject["id"]) => {
    setSelectedId(id);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 6-Color ByteByteGo Visual-Language Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
          Architecture Layers
        </span>
        {ARCHITECTURE_LAYERS.map((layer) => (
          <span
            key={layer.id}
            title={layer.description}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg)]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: layer.light }}
            />
            <span>{layer.label}</span>
          </span>
        ))}
      </div>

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
              onClick={() => handleSelectProject(item.id)}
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
              <span className="font-sans text-xs font-medium whitespace-nowrap">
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
          {/* Hero Strip */}
          <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[4px] bg-[#5A3A22] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#F7F6F2] dark:bg-[#C89B74] dark:text-[#09090B]">
                  {project.number}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  {project.category}
                </span>
                <span className="rounded-[4px] border border-[var(--line-strong)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#5A3A22] dark:text-[#C89B74]">
                  {project.badge}
                </span>
              </div>
              <h3 className="font-sans text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-[1.75rem]">
                {project.title}
              </h3>
              <p className="max-w-3xl text-sm text-[var(--muted)]">
                {project.subtitle}
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
              {project.links.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--line-strong)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[11px] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[#5A3A22] dark:hover:text-[#C89B74]"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* 3-Tab Switcher: Overview / Architecture / Simulation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Project view tabs"
              className="inline-flex rounded-[8px] border border-[var(--line-strong)] bg-[var(--bg)] p-1"
            >
              {(
                [
                  { id: "overview", label: "Overview", icon: FileText },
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
              {activeTab === "overview" && (
                <div className="flex flex-col gap-5">
                  {/* Problem · Decision · Trade-off · Outcome */}
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {[
                      { label: "Problem", body: project.problem },
                      { label: "Decision", body: project.decision },
                      { label: "Trade-off", body: project.tradeoff },
                      { label: "Outcome", body: project.outcome },
                    ].map((card) => (
                      <div
                        key={card.label}
                        className="rounded-[10px] border border-[var(--line)] bg-[var(--bg)] p-4"
                      >
                        <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                          {card.label}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Boundary / Correctness Callouts */}
                  {project.callouts && project.callouts.length > 0 && (
                    <div className="flex flex-col gap-2.5">
                      {project.callouts.map((c) => {
                        const isAlert =
                          c.tone === "boundary" ||
                          c.tone === "correctness" ||
                          c.tone === "warning";
                        return (
                          <div
                            key={c.title}
                            className={`flex gap-3 rounded-[10px] border p-3.5 text-xs leading-relaxed ${
                              c.tone === "boundary"
                                ? "border-[#DC2626]/35 bg-[#DC2626]/8 text-[var(--fg)] dark:border-[#F87171]/35"
                                : c.tone === "correctness" || c.tone === "warning"
                                  ? "border-[#D97706]/35 bg-[#D97706]/8 text-[var(--fg)] dark:border-[#FBBF24]/35"
                                  : "border-[var(--line-strong)] bg-[var(--surface-2)] text-[var(--fg)]"
                            }`}
                          >
                            {isAlert ? (
                              c.tone === "boundary" ? (
                                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626] dark:text-[#F87171]" />
                              ) : (
                                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                              )
                            ) : null}
                            <div>
                              <span className="font-semibold">{c.title}: </span>
                              <span className="text-[var(--muted)]">{c.body}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Equations (EquiScale) */}
                  {project.equations && project.equations.length > 0 && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                        Core Equations
                      </h4>
                      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                        {project.equations.map((eq) => (
                          <div
                            key={eq.label}
                            className="rounded-[10px] border border-[var(--line)] bg-[var(--bg)] p-3.5"
                          >
                            <div className="font-sans text-xs font-semibold text-[var(--fg)]">
                              {eq.label}
                            </div>
                            <div className="mt-1.5 rounded-[6px] bg-[var(--surface-2)] px-2.5 py-1.5 font-mono text-xs text-[var(--fg)]">
                              {eq.formula}
                            </div>
                            <p className="mt-1.5 text-xs text-[var(--muted)]">
                              {eq.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Command / API Domains (VoxPay) */}
                  {project.commandDomains && project.commandDomains.length > 0 && (
                    <div className="overflow-x-auto rounded-[10px] border border-[var(--line)] bg-[var(--bg)]">
                      <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                            <th className="px-3.5 py-2.5">Domain</th>
                            <th className="px-3.5 py-2.5">Endpoints</th>
                            <th className="px-3.5 py-2.5">Responsibility</th>
                          </tr>
                        </thead>
                        <tbody>
                          {project.commandDomains.map((row) => (
                            <tr
                              key={row.domain}
                              className="border-b border-[var(--line)] last:border-b-0"
                            >
                              <td className="px-3.5 py-2.5 font-semibold text-[var(--fg)]">
                                {row.domain}
                              </td>
                              <td className="px-3.5 py-2.5 font-mono text-[11px] text-[#5A3A22] dark:text-[#C89B74]">
                                {row.endpoints}
                              </td>
                              <td className="px-3.5 py-2.5 text-[var(--muted)]">
                                {row.notes}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Comparison Table (Clarify-AI vs MCP) */}
                  {project.comparisonTable && (
                    <div className="flex flex-col gap-2">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                        {project.comparisonTable.title}
                      </h4>
                      <div className="overflow-x-auto rounded-[10px] border border-[var(--line)] bg-[var(--bg)]">
                        <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                              {project.comparisonTable.headers.map((h) => (
                                <th key={h} className="px-3.5 py-2.5">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {project.comparisonTable.rows.map((cells) => (
                              <tr
                                key={cells[0]}
                                className="border-b border-[var(--line)] last:border-b-0"
                              >
                                <td className="px-3.5 py-2.5 font-semibold text-[var(--fg)]">
                                  {cells[0]}
                                </td>
                                <td className="px-3.5 py-2.5 text-[var(--muted)]">
                                  {cells[1]}
                                </td>
                                <td className="px-3.5 py-2.5 text-[var(--fg)]">
                                  {cells[2]}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Key Engineering Details */}
                  {project.keyDetails && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                        {project.keyDetails.title}
                      </h4>
                      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                        {project.keyDetails.items.map((item) => {
                          const layerColor = item.layer
                            ? LAYER_MAP[item.layer].light
                            : undefined;
                          return (
                            <div
                              key={item.heading}
                              className="rounded-[10px] border border-[var(--line)] bg-[var(--bg)] p-3.5"
                            >
                              <div className="flex items-center gap-2">
                                {layerColor && (
                                  <span
                                    className="h-2 w-2 shrink-0 rounded-full"
                                    style={{ backgroundColor: layerColor }}
                                  />
                                )}
                                <span className="font-sans text-xs font-semibold text-[var(--fg)]">
                                  {item.heading}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                                {item.detail}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Secondary Details (e.g. Planned Extensions) */}
                  {project.secondaryDetails && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        {project.secondaryDetails.title}
                      </h4>
                      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                        {project.secondaryDetails.items.map((item) => (
                          <div
                            key={item.heading}
                            className="rounded-[10px] border border-dashed border-[var(--line-strong)] bg-[var(--bg)] p-3.5"
                          >
                            <div className="font-sans text-xs font-semibold text-[var(--fg)]">
                              {item.heading}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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

      {/* Collapsible Reference Footer: Shared Pattern, Additional Notebook Projects, Accuracy Checklist */}
      <div className="overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--surface)]">
        <button
          type="button"
          onClick={() => setFooterOpen((v) => !v)}
          aria-expanded={footerOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[var(--surface-hover)]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
            Reference · Shared Pattern, Additional Notebook Projects & Accuracy Checklist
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
