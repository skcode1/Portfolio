"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { FlagshipProject } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { CopyButton } from "@/components/CopyButton";

type ViewMode = "overview" | "architecture";

interface CaseStudyCardProps {
  project: FlagshipProject;
  variant?: "card" | "full";
  className?: string;
}

export function CaseStudyCard({
  project,
  variant = "card",
  className = "",
}: CaseStudyCardProps) {
  const [mode, setMode] = useState<ViewMode>("overview");

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === `#${project.slug}:architecture`) {
        setMode("architecture");
      } else if (hash === `#${project.slug}:overview`) {
        setMode("overview");
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [project.slug]);

  const handleModeChange = (next: ViewMode) => {
    setMode(next);
    if (typeof window !== "undefined") {
      const nextHash =
        next === "architecture"
          ? `#${project.slug}:architecture`
          : `#${project.slug}`;
      window.history.replaceState(null, "", nextHash);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <article
        id={project.slug}
        aria-labelledby={`${project.slug}-title`}
        className={`relative scroll-mt-24 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 transition-colors sm:p-9 ${className}`}
      >
        {/* Solid 44px circular index badge, inset from the card corner */}
        <span
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs font-medium text-[var(--text-primary)] tabular-nums"
          aria-label={`Case study ${project.number}`}
        >
          {project.number}
        </span>

        <header className="pr-14">
          <h3 id={`${project.slug}-title`} className="type-h3 text-fg">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-muted">{project.summary}</p>
        </header>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={`${project.title} view switcher`}
            className="inline-flex rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "overview"}
              onClick={() => handleModeChange("overview")}
              className={`rounded-[4px] px-3 py-1 font-mono text-xs transition-colors duration-150 ${
                mode === "overview"
                  ? "bg-[var(--text-primary)] font-medium text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "architecture"}
              onClick={() => handleModeChange("architecture")}
              className={`rounded-[4px] px-3 py-1 font-mono text-xs transition-colors duration-150 ${
                mode === "architecture"
                  ? "bg-[var(--text-primary)] font-medium text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              Architecture
            </button>
          </div>

          {project.commandSnippet && (
            <div className="flex items-center gap-2 rounded-tag border border-line bg-surface-2 px-2.5 py-1">
              <code className="font-mono text-xs text-fg">
                $ {project.commandSnippet}
              </code>
              <CopyButton
                value={project.commandSnippet}
                label="Copy"
                iconOnly
                className="border-0 bg-transparent px-1 py-0.5"
              />
            </div>
          )}
        </div>

        <div className="mt-5">
          <AnimatePresence mode="wait" initial={false}>
            {mode === "overview" ? (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="space-y-3.5 text-sm"
              >
                <div>
                  <div className="type-mono-label text-muted">Problem</div>
                  <p className="mt-1 text-fg/95">{project.problem}</p>
                </div>

                <div>
                  <div className="type-mono-label text-muted">Decision</div>
                  <p className="mt-1 text-fg/95">{project.decision}</p>
                </div>

                <div>
                  <div className="type-mono-label text-muted">Trade-off</div>
                  <p className="mt-1 text-muted">{project.tradeoff}</p>
                </div>

                <div
                  className={
                    project.hasMeasuredOutcome
                      ? "rounded-tag border border-accent bg-accent-soft px-3.5 py-2.5"
                      : "rounded-tag border border-line bg-surface-2 px-3.5 py-2.5"
                  }
                >
                  <div
                    className={`type-mono-label ${
                      project.hasMeasuredOutcome ? "text-accent" : "text-muted"
                    }`}
                  >
                    Outcome
                  </div>
                  <p
                    className={`mt-1 ${
                      project.hasMeasuredOutcome
                        ? "font-medium text-fg"
                        : "text-fg/90"
                    }`}
                  >
                    {project.outcome}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <ArchitectureDiagram
                  projectTitle={project.title}
                  nodes={project.architecture.nodes}
                  edges={project.architecture.edges}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ul
          aria-label="Technologies used"
          className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[6px] border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--fg)]/85"
            >
              {tag}
            </li>
          ))}
        </ul>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-fg transition-colors hover:text-accent"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  width={14}
                  height={14}
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          {variant === "card" && (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1 font-mono text-accent transition-opacity hover:opacity-80"
            >
              <span>Deep dive</span>
              <ArrowUpRight
                width={14}
                height={14}
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
            </Link>
          )}
        </footer>
      </article>
    </MotionConfig>
  );
}
