"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  FLAGSHIP_PROJECTS,
  type ProjectDomainFilter,
} from "@/data/projects";
import { ProjectFolderCard } from "@/components/ProjectFolderCard";

const DOMAIN_TABS: { id: ProjectDomainFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "systems", label: "Systems & Backend" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "archive", label: "Archive" },
];

interface ProjectsSectionProps {
  mode?: "preview" | "index";
}

export function ProjectsSection({ mode = "preview" }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectDomainFilter>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    if (mode === "preview" || filter === "all") {
      return FLAGSHIP_PROJECTS;
    }
    return FLAGSHIP_PROJECTS.filter(
      (project) => project.domainFilter === filter
    );
  }, [filter, mode]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="work"
        aria-labelledby={mode === "preview" ? "work-heading" : undefined}
        className={`mx-auto max-w-[1440px] scroll-mt-24 px-[5%] sm:px-10 lg:px-[72px] xl:px-[96px] ${
          mode === "preview"
            ? "border-t border-[var(--line)] py-16 sm:py-20"
            : "pb-16 pt-6"
        }`}
      >
        {mode === "preview" ? (
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="type-mono-label text-[var(--muted)]">
                Selected Work · 9.94 CGPA · B.Tech CSE @ SRMIST
              </p>
              <h2
                id="work-heading"
                className="mt-2 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--fg)] sm:text-[44px]"
              >
                Clean architecture.{" "}
                <span className="text-[var(--accent)]">Real systems.</span>
              </h2>
            </div>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
            >
              <span>View All Projects</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        ) : (
          <div className="mb-8 flex justify-start overflow-x-auto pb-1">
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="inline-flex min-w-max items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1"
            >
              {DOMAIN_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[11.5px] transition-colors duration-150 ${
                      active
                        ? "font-medium text-[var(--fg)]"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectsFilterPill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="nav-sculpted-pill absolute inset-0 z-0 !rounded-full"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <motion.div
          layout={!shouldReduceMotion}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectFolderCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
