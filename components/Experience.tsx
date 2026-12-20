"use client";

import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE } from "@/data/experience";
import { VerticalTrainRail } from "@/components/ScrollTrainTrack";

export function Experience({
  hideHeading = false,
}: {
  hideHeading?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="experience"
        aria-labelledby={hideHeading ? undefined : "experience-heading"}
        aria-label={hideHeading ? "Experience timeline" : undefined}
        className={`mx-auto max-w-[1440px] scroll-mt-24 px-[5%] sm:px-10 lg:px-[72px] xl:px-[96px] ${
          hideHeading
            ? "pb-16 pt-4 sm:pb-20"
            : "border-t border-[var(--line)] py-16 sm:py-20"
        }`}
      >
        {!hideHeading && (
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="type-mono-label text-[var(--muted)]">Timeline</p>
              <h2
                id="experience-heading"
                className="type-h2 mt-2 text-[var(--fg)]"
              >
                Exper
                <span className="text-[#5A3A22] dark:text-[#C89B74]">
                  ience.
                </span>
              </h2>
            </div>
            <p className="font-mono text-xs text-[var(--muted)]">
              Chronological · Newest first
            </p>
          </div>
        )}

        {/* Scroll-Linked Vertical Railway Track + Experience Cards */}
        <VerticalTrainRail>
          <ol className="flex flex-col gap-4">
            {EXPERIENCE.map((item, idx) => (
              <motion.li
                key={`${item.period}-${item.role}-${item.organization}`}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.36,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]/40 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-6">
                  <div className="md:col-span-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[var(--line)] bg-[var(--surface-2)] px-3 py-0.5 font-mono text-xs text-[var(--muted)]">
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                          Present
                        </span>
                      )}
                    </div>
                    <div className="mt-2.5 text-sm font-medium text-[var(--fg)]">
                      {item.organization}
                    </div>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="type-h3 text-[var(--fg)]">{item.role}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-[0.9375rem]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </VerticalTrainRail>
      </section>
    </MotionConfig>
  );
}
