"use client";

import { useMemo, useState } from "react";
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
  { id: "systems", label: "Systems" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "archive", label: "Archive" },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectDomainFilter>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    if (filter === "all") {
      return FLAGSHIP_PROJECTS;
    }
    return FLAGSHIP_PROJECTS.filter(
      (project) => project.domainFilter === filter
    );
  }, [filter]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="folder-index"
        aria-labelledby="folder-index-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="type-mono-label text-[var(--muted)]">
              Interactive Catalog · 01–06
            </p>
            <h2
              id="folder-index-heading"
              className="type-h2 mt-2 text-[var(--fg)]"
            >
              All{" "}
              <span className="text-[#5A3A22] dark:text-[#C89B74]">
                projects.
              </span>
            </h2>
          </div>

          <div className="flex justify-start overflow-x-auto pb-1">
            <div
              role="tablist"
              aria-label="Filter folder index by domain"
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
                        layoutId="projectFilterPill"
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
        </div>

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
