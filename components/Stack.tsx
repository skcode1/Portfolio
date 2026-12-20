"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { X } from "lucide-react";
import { SKILL_FOLDERS, type SkillFolderId } from "@/data/stack";
import { SkillFolder, getSkillIcon } from "@/components/SkillFolder";

export function Stack({ hideHeading = false }: { hideHeading?: boolean }) {
  const [openFolderId, setOpenFolderId] = useState<SkillFolderId | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeFolder =
    SKILL_FOLDERS.find((folder) => folder.id === openFolderId) ?? null;

  useEffect(() => {
    if (!openFolderId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenFolderId(null);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (
        containerRef.current &&
        target &&
        !containerRef.current.contains(target)
      ) {
        setOpenFolderId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [openFolderId]);

  const handleToggle = (id: SkillFolderId) => {
    setOpenFolderId((prev) => (prev === id ? null : id));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="stack"
        aria-labelledby={hideHeading ? undefined : "stack-heading"}
        aria-label={hideHeading ? "Technical stack interactive folders" : undefined}
        className={`mx-auto max-w-[1440px] scroll-mt-24 px-[5%] sm:px-10 lg:px-[72px] xl:px-[96px] ${
          hideHeading
            ? "pb-16 pt-2"
            : "border-t border-[var(--line)] py-16"
        }`}
      >
        {/* Section Header */}
        {!hideHeading && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="stack-heading"
              className="font-sans text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]"
            >
              <span className="text-[var(--fg)]">Technical stack.</span>{" "}
              <span className="text-[var(--accent)]">Interactive folders.</span>
            </h2>

            {/*  <p className="font-mono text-[12px] text-[var(--muted)]">
              Click any folder to inspect skills
            </p> */}
          </div>
        )}

        {/* Outside-Click Scope for Folder Row & Detail Tray */}
        <div ref={containerRef}>
          {/* Balanced 3-Column Folder Row aligned flush with heading & Experience */}
          <div
            className={`grid grid-cols-1 items-end gap-8 pb-6 md:grid-cols-3 md:gap-7 lg:gap-9 ${
              hideHeading ? "pt-14 sm:pt-16" : "pt-24"
            }`}
          >
            {SKILL_FOLDERS.map((folder) => (
              <SkillFolder
                key={folder.id}
                folder={folder}
                isOpen={openFolderId === folder.id}
                onToggle={() => handleToggle(folder.id)}
              />
            ))}
          </div>

          {/* Expanding Folder Content Grid — Unfolds directly below the 3 folders on click */}
          <AnimatePresence mode="wait">
            {activeFolder && (
              <motion.div
                key={activeFolder.id}
                id={`folder-tray-${activeFolder.id}`}
                role="region"
                aria-label={`${activeFolder.title} skills breakdown`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0, y: -12 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, height: "auto", y: 0 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0, y: -10 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.12 : 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden"
              >
                <div className="mt-6 rounded-[18px] border border-[var(--line)] bg-[var(--grid-surface)] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.06)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.36)]">
                  {/* Drawer Header */}
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: activeFolder.primaryColor }}
                      />
                      <h3 className="font-sans text-[17px] font-semibold text-[var(--fg)]">
                        {activeFolder.index} · {activeFolder.title}
                      </h3>
                      <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)] tabular-nums">
                        {activeFolder.countLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenFolderId(null)}
                      aria-label={`Close ${activeFolder.title} folder`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <span>Close (Esc)</span>
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Staggered Skill Cards Grid */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {activeFolder.items.map((skill, index) => {
                      const Icon = getSkillIcon(skill.name, skill.category);
                      return (
                        <motion.article
                          key={skill.name}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 12, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            duration: shouldReduceMotion ? 0.12 : 0.24,
                            delay: shouldReduceMotion ? 0 : index * 0.03,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="group flex items-start gap-3.5 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--line-strong)]"
                        >
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#DFD7CE]/70 text-[#5A3A22] dark:bg-[#F2E0C7]/90 dark:text-[#5A3A22]">
                            <Icon className="h-3.5 w-3.5" strokeWidth={2.1} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h4 className="font-sans text-[14px] font-semibold text-[var(--fg)]">
                                {skill.name}
                              </h4>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                                {skill.domain}
                              </span>
                            </div>
                            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--muted)]">
                              {skill.usageNote}
                            </p>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
