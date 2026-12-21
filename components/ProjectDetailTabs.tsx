"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, FileText, GitBranch, ShieldAlert } from "lucide-react";
import {
  ARCHITECTURE_LAYERS,
  LAYER_MAP,
  type ArchitectureProject,
} from "@/data/architecturePortfolio";
import { MermaidDiagram } from "@/components/technical/MermaidDiagram";

type DetailTab = "overview" | "architecture";

export function ProjectDetailTabs({ project }: { project: ArchitectureProject }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");

  return (
    <div className="mt-8 flex flex-col gap-5">
      {/* 2-Tab Switcher: Overview & Architecture ONLY (no Simulation) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Project documentation tabs"
          className="inline-flex rounded-[8px] border border-[var(--line-strong)] bg-[var(--surface)] p-1"
        >
          {(
            [
              { id: "overview", label: "Overview", icon: FileText },
              {
                id: "architecture",
                label: `Architecture (${project.diagrams.length})`,
                icon: GitBranch,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                  active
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

        {/* ByteByteGo 6-Layer Legend */}
        <div className="flex flex-wrap items-center gap-3 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <span
              key={layer.id}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--muted)]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: layer.light }}
              />
              <span>{layer.shortLabel}</span>
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.18 }}
        >
          {activeTab === "overview" ? (
            <div className="flex flex-col gap-5">
              {/* Problem · Decision · Trade-off · Outcome */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {[
                  { label: "Problem", body: project.problem },
                  { label: "Decision", body: project.decision },
                  { label: "Trade-off", body: project.tradeoff },
                  { label: "Outcome", body: project.outcome },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-5"
                  >
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                      {card.label}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--fg)]">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Callouts */}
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
                        className={`flex gap-3 rounded-[10px] border p-4 text-xs leading-relaxed ${
                          c.tone === "boundary"
                            ? "border-[#DC2626]/35 bg-[#DC2626]/8 text-[var(--fg)] dark:border-[#F87171]/35"
                            : c.tone === "correctness" || c.tone === "warning"
                              ? "border-[#D97706]/35 bg-[#D97706]/8 text-[var(--fg)] dark:border-[#FBBF24]/35"
                              : "border-[var(--line-strong)] bg-[var(--surface)] text-[var(--fg)]"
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

              {/* Equations */}
              {project.equations && project.equations.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                    Core Equations
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {project.equations.map((eq) => (
                      <div
                        key={eq.label}
                        className="rounded-[10px] border border-[var(--line)] bg-[var(--surface)] p-4"
                      >
                        <div className="font-sans text-xs font-semibold text-[var(--fg)]">
                          {eq.label}
                        </div>
                        <div className="mt-1.5 rounded-[6px] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--fg)]">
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

              {/* Command / API Domains */}
              {project.commandDomains && project.commandDomains.length > 0 && (
                <div className="overflow-x-auto rounded-[10px] border border-[var(--line)] bg-[var(--surface)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                        <th className="px-4 py-2.5">Domain</th>
                        <th className="px-4 py-2.5">Endpoints</th>
                        <th className="px-4 py-2.5">Responsibility</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.commandDomains.map((row) => (
                        <tr
                          key={row.domain}
                          className="border-b border-[var(--line)] last:border-b-0"
                        >
                          <td className="px-4 py-2.5 font-semibold text-[var(--fg)]">
                            {row.domain}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[11px] text-[#5A3A22] dark:text-[#C89B74]">
                            {row.endpoints}
                          </td>
                          <td className="px-4 py-2.5 text-[var(--muted)]">
                            {row.notes}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Comparison Table */}
              {project.comparisonTable && (
                <div className="flex flex-col gap-2">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                    {project.comparisonTable.title}
                  </h3>
                  <div className="overflow-x-auto rounded-[10px] border border-[var(--line)] bg-[var(--surface)]">
                    <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                          {project.comparisonTable.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5">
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
                            <td className="px-4 py-2.5 font-semibold text-[var(--fg)]">
                              {cells[0]}
                            </td>
                            <td className="px-4 py-2.5 text-[var(--muted)]">
                              {cells[1]}
                            </td>
                            <td className="px-4 py-2.5 text-[var(--fg)]">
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
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C89B74]">
                    {project.keyDetails.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {project.keyDetails.items.map((item) => {
                      const layerColor = item.layer
                        ? LAYER_MAP[item.layer].light
                        : undefined;
                      return (
                        <div
                          key={item.heading}
                          className="rounded-[10px] border border-[var(--line)] bg-[var(--surface)] p-4"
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

              {/* Secondary Details */}
              {project.secondaryDetails && (
                <div className="flex flex-col gap-2.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {project.secondaryDetails.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {project.secondaryDetails.items.map((item) => (
                      <div
                        key={item.heading}
                        className="rounded-[10px] border border-dashed border-[var(--line-strong)] bg-[var(--surface)] p-4"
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
          ) : (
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
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
