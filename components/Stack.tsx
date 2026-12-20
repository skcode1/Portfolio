"use client";

import { useMemo, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  SKILL_ITEMS,
  STACK_DOMAINS,
  type SkillCategoryId,
} from "@/data/stack";

const FILTER_TABS: {
  id: SkillCategoryId;
  label: string;
  count: number;
}[] = [
  { id: "all", label: "All Systems", count: SKILL_ITEMS.length },
  ...STACK_DOMAINS.map((domain) => ({
    id: domain.id,
    label: domain.tabLabel,
    count: domain.items.length,
  })),
];

function SkillDomainGlyph({
  category,
}: {
  category: Exclude<SkillCategoryId, "all">;
}) {
  switch (category) {
    case "languages":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]"
        >
          <path
            d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai-ml":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]"
        >
          <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M8.1 11.1L15.9 7.8M8.1 12.9L15.9 16.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "backend":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]"
        >
          <rect
            x="4"
            y="4.5"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="4"
            y="13.5"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <circle cx="8" cy="7.5" r="0.9" fill="currentColor" />
          <circle cx="8" cy="16.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "frontend":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]"
        >
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M3.5 9.5H20.5M9.5 9.5V19.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );
    case "tools":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]"
        >
          <path
            d="M4.5 7.5L9.5 12L4.5 16.5M12 16.5H19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
}

export function Stack() {
  const [selectedCategory, setSelectedCategory] =
    useState<SkillCategoryId>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills = useMemo(() => {
    if (selectedCategory === "all") return SKILL_ITEMS;
    return SKILL_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="stack"
        aria-labelledby="stack-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-mono-label text-[var(--muted)]">
              Technical Inventory
            </p>
            <h2 id="stack-heading" className="type-h2 mt-2 text-[var(--fg)]">
              Stack &amp; Domain Matrix
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--muted)]">
            {visibleSkills.length} of {SKILL_ITEMS.length} verified tools
          </p>
        </div>

        {/* Top Interactive Category Filter Dock */}
        <div className="mb-8 flex justify-start overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Filter stack by engineering domain"
            className="inline-flex min-w-max items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11.5px] transition-colors duration-150 ${
                    active
                      ? "font-medium text-[var(--fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeSkillDomain"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 340, damping: 30 }
                      }
                      className="absolute inset-0 -z-0 rounded-full border border-[var(--line-strong)] bg-[var(--surface-2)]"
                    />
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Bento Skill Cards */}
        <motion.div
          layout={!shouldReduceMotion}
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleSkills.map((skill) => (
              <motion.article
                key={skill.name}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }
                }
                transition={{
                  duration: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-start gap-3.5 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--surface-hover)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-2)]">
                  <SkillDomainGlyph category={skill.category} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-sans text-[15px] font-medium text-[var(--fg)]">
                      {skill.name}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      {skill.domain}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-snug text-[var(--muted)]">
                    {skill.usageNote}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
