"use client";

import { useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ARCHIVE_PROJECTS } from "@/data/projects";

export function Archive() {
  const [openTitle, setOpenTitle] = useState<string | null>(
    ARCHIVE_PROJECTS[0]?.title ?? null
  );
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (title: string) => {
    setOpenTitle((prev) => (prev === title ? null : title));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="archive"
        aria-labelledby="archive-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-mono-label text-[var(--muted)]">
              Engineering Lab
            </p>
            <h2 id="archive-heading" className="type-h2 mt-2 text-[var(--fg)]">
              Archive &amp;{" "}
              <span className="text-[#5A3A22] dark:text-[#C89B74]">
                Utilities
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--muted)]">
            {ARCHIVE_PROJECTS.length} repositories &amp; guides · Select to
            inspect
          </p>
        </div>

        <ul className="divide-y divide-[var(--line)] rounded-[14px] border border-[var(--line)] bg-[var(--surface)]">
          {ARCHIVE_PROJECTS.map((item) => {
            const isOpen = openTitle === item.title;
            const panelId = `archive-panel-${item.title
              .toLowerCase()
              .replace(/[^a-z0-9]/g, "-")}`;

            return (
              <li key={item.title} className="transition-colors">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.title)}
                  onMouseEnter={() => setOpenTitle(item.title)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <span className="text-[15px] font-semibold text-[var(--fg)]">
                      {item.title}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {item.summary}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)] sm:inline-block">
                      {item.domain}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-[var(--accent)]"
                          : "text-[var(--muted)]"
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col justify-between gap-4 border-t border-[var(--line)] bg-[var(--surface-2)]/50 px-6 py-4 sm:flex-row sm:items-center">
                        <div className="space-y-2">
                          <p className="max-w-2xl text-sm text-[var(--fg-body)]">
                            {item.detail}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.stackTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sculpted-cta-pill !h-[38px] shrink-0 !px-4 font-mono !text-xs"
                        >
                          <span>View on GitHub</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </section>
    </MotionConfig>
  );
}
