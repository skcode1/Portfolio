"use client";

import Image from "next/image";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const PROOF_METRICS = [
  { metric: "Top 100 / 4,400+", label: "Guidewire DevTrails" },
  { metric: "Finalist / 30+ Teams", label: "DeFy'26, VIT Chennai" },
  { metric: "2 PyPI Packages", label: "clarify-ai & clarify-ai-mcp" },
  { metric: "9.94 CGPA", label: "SRMIST Ramapuram" },
] as const;

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-mono-label text-[var(--muted)]">
              Background &amp; Credentials
            </p>
            <h2 id="about-heading" className="type-h2 mt-2 text-[var(--fg)]">
              About
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--muted)]">
            {PROFILE.domains.join(" · ")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Tile A: Narrative & Portrait Split (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative flex w-full max-w-[180px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--bg)] p-3 dark:border-white/10 dark:bg-[#111113]">
                <Image
                  src="/images/hero-portrait.png"
                  alt="Charcoal sketch portrait of Soumik Kar"
                  width={360}
                  height={420}
                  className="h-auto w-full object-contain mix-blend-multiply dark:rounded-[8px] dark:mix-blend-normal dark:contrast-[1.06]"
                />
              </div>

              <div>
                <div className="type-mono-label text-[var(--accent)]">
                  {PROFILE.location} · B.Tech CSE
                </div>
                <p className="mt-3 text-[15px] leading-[1.65] text-[var(--fg-body)] sm:text-base">
                  {PROFILE.aboutNarrative}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Tile B: Academic & Credential Ledger (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.4,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between gap-5 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="type-mono-label text-[var(--muted)]">
                Academic Ledger
              </h3>
              <ul className="mt-3 divide-y divide-[var(--line)]">
                {PROFILE.education.map((edu) => (
                  <li
                    key={`${edu.degree}-${edu.institution}`}
                    className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--fg)]">
                        {edu.degree}
                      </div>
                      <div className="text-xs text-[var(--muted)]">
                        {edu.institution}
                      </div>
                    </div>
                    <div className="shrink-0 text-right font-mono text-xs tabular-nums">
                      <div className="font-medium text-[var(--fg)]">
                        {edu.grade}
                      </div>
                      <div className="text-[var(--muted)]">{edu.period}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--line)] pt-4">
              <h3 className="type-mono-label text-[var(--muted)]">
                Certifications
              </h3>
              <ul className="mt-3 divide-y divide-[var(--line)]">
                {PROFILE.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm font-medium text-[var(--fg)]">
                        {cert.title}
                      </div>
                      <div className="text-xs text-[var(--muted)]">
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                      {cert.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Tile C: Verified Proof Strip (4 mini metric cards across 12 cols) */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
            {PROOF_METRICS.map((item) => (
              <div
                key={item.metric}
                className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div className="font-mono text-lg font-semibold tracking-tight text-[var(--fg)] tabular-nums">
                  {item.metric}
                </div>
                <p className="mt-1 text-xs font-medium text-[var(--muted)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
