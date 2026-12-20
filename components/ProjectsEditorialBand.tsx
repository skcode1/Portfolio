"use client";

import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { CopyButton } from "@/components/CopyButton";

interface FeaturedComparisonCard {
  title: string;
  metric: string;
  sideLabel: string;
  sideLabelMaxWidth: string;
  summary: string;
  ctaLabel: string;
  href: string;
  copyCommand?: string;
}

interface LedgerComparisonRow {
  title: string;
  spec: string;
  context: string;
  href: string;
  tinted: boolean;
}

const FEATURED_COMPARISON_CARDS: FeaturedComparisonCard[] = [
  {
    title: "Clarify-AI",
    metric: "<50 MB",
    sideLabel: "PyTorch-free local inference runtime",
    sideLabelMaxWidth: "max-w-[170px]",
    summary:
      "ONNX Runtime and OpenCV upscaling with overlap-blended 256×256 tiling, SHA-256 model caching, and a 4-tool FastMCP agent server.",
    ctaLabel: "Read Clarify-AI case study",
    href: "/projects/clarify-ai",
    copyCommand: "pip install clarify-ai",
  },
  {
    title: "EquiScale",
    metric: "Top 100",
    sideLabel: "of 4,400+ teams at Guidewire DevTrails",
    sideLabelMaxWidth: "max-w-[180px]",
    summary:
      "Parametric insurance pricing for gig workers using a 4-state Markov chain, exact PMF VaR, entropy loading, and zero-computation fraud checks.",
    ctaLabel: "Read EquiScale case study",
    href: "/projects/equiscale",
  },
];

const LEDGER_ROWS: LedgerComparisonRow[] = [
  {
    title: "Maritime Oil Spill Detection",
    spec: "ResNet-34 + RK2",
    context: "Sentinel-1 SAR to ranked AIS vessels",
    href: "/projects/maritime-oil-spill",
    tinted: false,
  },
  {
    title: "NLDB Engine",
    spec: "SHA-256 + AST",
    context: "lock-free guarded natural-language SQL",
    href: "/projects/nldb-engine",
    tinted: true,
  },
  {
    title: "Enterprise Logistics Platform",
    spec: "OSRM + Monte Carlo",
    context: "unified telemetry, dispatch & ETA simulation",
    href: "/projects/enterprise-logistics",
    tinted: false,
  },
];

export function ProjectsEditorialBand() {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = (index: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.4,
            delay: index * 0.06,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="projects-editorial-heading"
        className="mx-auto max-w-[1440px] px-[5%] pb-16 pt-12 sm:px-10 lg:px-[72px] xl:px-[96px]"
      >
        {/* Part A — Two-Tone Editorial Header Row */}
        <motion.div
          {...motionProps(0)}
          className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
        >
          <h1
            id="projects-editorial-heading"
            className="font-sans text-[clamp(2.25rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--fg)]"
          >
            Clean architecture.{" "}
            <span className="text-[var(--accent)]">Real systems.</span>
          </h1>
          <p className="font-mono text-[12.5px] text-[var(--muted)] sm:text-right">
            <strong className="font-semibold text-[var(--fg)]">
              9.94 CGPA
            </strong>{" "}
            · 2 PyPI packages · 5 flagships
          </p>
        </motion.div>

        {/* Part B — Equal 2-Grid Outcome Comparison */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FEATURED_COMPARISON_CARDS.map((card, index) => (
            <motion.article
              key={card.title}
              {...motionProps(index + 1)}
              className="group flex min-h-[250px] flex-col justify-between bg-[var(--surface-2)]/75 p-7 transition-colors duration-200 hover:bg-[var(--surface-hover)]/80 sm:p-9 dark:border dark:border-[var(--line)] dark:bg-[var(--surface)] dark:hover:border-[var(--line-strong)]"
            >
              <div>
                <h2 className="font-sans text-[19px] font-medium text-[var(--fg)]">
                  {card.title}
                </h2>

                <div className="my-6 flex items-center gap-5">
                  <span className="font-sans text-[clamp(2.75rem,4.5vw,3.75rem)] font-normal leading-none tracking-[-0.03em] text-[var(--accent)] tabular-nums">
                    {card.metric}
                  </span>
                  <p
                    className={`${card.sideLabelMaxWidth} text-[13px] leading-[1.45] text-[var(--muted)]`}
                  >
                    {card.sideLabel}
                  </p>
                </div>

                <p className="max-w-[440px] text-[13.5px] leading-[1.6] text-[var(--muted)]">
                  {card.summary}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={card.href}
                  className="inline-flex w-fit items-center gap-1 border-b border-[var(--fg)]/45 pb-0.5 text-[13px] font-medium text-[var(--fg)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  <span>{card.ctaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </Link>

                {card.copyCommand && (
                  <CopyButton
                    value={card.copyCommand}
                    label={`$ ${card.copyCommand}`}
                    copiedLabel="Copied pip install"
                    className="!border-0 !bg-transparent !p-0 !text-[11.5px] !text-[var(--muted)] hover:!bg-transparent hover:!text-[var(--accent)]"
                  />
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Part C — Minimal Alternating-Row Comparison Ledger */}
        <motion.div {...motionProps(3)} className="mt-6 flex flex-col">
          {LEDGER_ROWS.map((row) => (
            <Link
              key={row.title}
              href={row.href}
              className={`group grid grid-cols-1 items-center gap-2 px-6 py-[18px] transition-colors duration-200 hover:bg-[var(--surface-hover)]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:grid-cols-[1.5fr_1fr_1.4fr_auto] sm:gap-4 ${
                row.tinted
                  ? "bg-[var(--surface-2)]/75 dark:border dark:border-[var(--line)] dark:bg-[var(--surface)]"
                  : "bg-transparent"
              }`}
            >
              <span className="text-[15.5px] font-medium text-[var(--fg)]">
                {row.title}
              </span>
              <span className="font-sans text-[20px] font-normal tracking-[-0.02em] text-[var(--fg)] tabular-nums">
                {row.spec}
              </span>
              <span className="text-[12.5px] text-[var(--muted)]">
                {row.context}
              </span>
              <span
                aria-hidden="true"
                className="justify-self-end text-[var(--muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
              >
                ↗
              </span>
            </Link>
          ))}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
