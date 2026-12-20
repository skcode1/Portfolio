"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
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
  const shouldReduceMotion = useReducedMotion();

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
      <motion.article
        id={project.slug}
        aria-labelledby={`${project.slug}-title`}
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className={`relative scroll-mt-24 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)]/40 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-9 ${className}`}
      >
        {/* 01-05 Index Pill */}
        <span
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-2)] font-mono text-xs font-medium text-[var(--fg)] tabular-nums"
          aria-label={`Case study ${project.number}`}
        >
          {project.number}
        </span>

        {/* Eyebrow Outcome Callout */}
        <div className="mb-3 flex items-center gap-2 pr-14">
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full ${
              project.hasMeasuredOutcome
                ? "bg-[var(--accent)]"
                : "bg-[var(--muted)]"
            }`}
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted)]">
            {project.eyebrowOutcome}
          </span>
        </div>

        <header className="pr-14">
          <h3 id={`${project.slug}-title`} className="type-h3 text-[var(--fg)]">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-[var(--muted)]">
            {project.summary}
          </p>
        </header>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={`${project.title} view switcher`}
            className="inline-flex rounded-[100px] border border-[var(--line)] bg-[var(--surface-2)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "overview"}
              onClick={() => handleModeChange("overview")}
              className={`relative rounded-[100px] px-3.5 py-1 font-mono text-xs transition-colors duration-150 ${
                mode === "overview"
                  ? "font-medium text-[var(--tab-active-fg)]"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {mode === "overview" && (
                <motion.span
                  layoutId={`case-tab-${project.slug}`}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 340, damping: 30 }
                  }
                  className="absolute inset-0 rounded-[100px] border border-[var(--line-strong)] bg-[var(--tab-active-bg)] shadow-[var(--tab-active-shadow)]"
                />
              )}
              <span className="relative z-10">Overview</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "architecture"}
              onClick={() => handleModeChange("architecture")}
              className={`relative rounded-[100px] px-3.5 py-1 font-mono text-xs transition-colors duration-150 ${
                mode === "architecture"
                  ? "font-medium text-[var(--tab-active-fg)]"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {mode === "architecture" && (
                <motion.span
                  layoutId={`case-tab-${project.slug}`}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 340, damping: 30 }
                  }
                  className="absolute inset-0 rounded-[100px] border border-[var(--line-strong)] bg-[var(--tab-active-bg)] shadow-[var(--tab-active-shadow)]"
                />
              )}
              <span className="relative z-10">Architecture</span>
            </button>
          </div>

          {project.commandSnippet && (
            <div className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1">
              <code className="font-mono text-xs text-[var(--fg)]">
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
                  <div className="type-mono-label text-[var(--muted)]">
                    Problem
                  </div>
                  <p className="mt-1 text-[var(--fg)]">{project.problem}</p>
                </div>

                <div>
                  <div className="type-mono-label text-[var(--muted)]">
                    Decision
                  </div>
                  <p className="mt-1 text-[var(--fg-body)]">
                    {project.decision}
                  </p>
                </div>

                <div>
                  <div className="type-mono-label text-[var(--muted)]">
                    Trade-off
                  </div>
                  <p className="mt-1 text-[var(--muted)]">{project.tradeoff}</p>
                </div>

                <div
                  className={
                    project.hasMeasuredOutcome
                      ? "rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-2.5"
                      : "rounded-lg border border-[var(--line)] bg-[var(--surface-2)] px-3.5 py-2.5"
                  }
                >
                  <div
                    className={`type-mono-label ${
                      project.hasMeasuredOutcome
                        ? "text-[var(--accent)]"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    Outcome
                  </div>
                  <p
                    className={`mt-1 ${
                      project.hasMeasuredOutcome
                        ? "font-medium text-[var(--fg)]"
                        : "text-[var(--fg-body)]"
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
          className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--line)] pt-4"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--muted)]"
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
                className="inline-flex items-center gap-1 font-mono text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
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
              className="inline-flex items-center gap-1 font-mono text-[var(--accent)] transition-opacity hover:opacity-80"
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
      </motion.article>
    </MotionConfig>
  );
}
