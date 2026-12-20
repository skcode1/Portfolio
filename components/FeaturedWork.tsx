"use client";

import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

interface FlagshipMetricCard {
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  metric: string;
  descriptor: string;
  body: string;
  linkLabel: string;
  href: string;
}

interface CompactIndexRow {
  slug: string;
  project: string;
  metric: string;
  description: string;
  href: string;
  highlighted?: boolean;
}

const FLAGSHIP_CARDS: FlagshipMetricCard[] = [
  {
    slug: "clarify-ai",
    number: "01",
    eyebrow: "< 50 MB RUNTIME · < 2 GB PEAK RAM ON 4K",
    title: "Clarify AI",
    metric: "<50 MB",
    descriptor: "PyTorch-free local runtime capping RAM under 2 GB on 4K images",
    body: "Zero-config local image upscaling and restoration on PyPI. Ships a multi-model ONNX registry (SPAN, GFPGAN) with CUDA/CoreML routing and an async FastMCP agent server.",
    linkLabel: "View Clarify on PyPI & GitHub",
    href: "https://github.com/skcode1/Clarify",
  },
  {
    slug: "maritime-oil-spill",
    number: "02",
    eyebrow: "4-STAGE SAR + LAGRANGIAN RK2 + AIS ATTRIBUTION",
    title: "MariScope",
    metric: "0 False Pixels",
    descriptor: "Calibrated SAR oil-slick detection across 4 deterministic stages",
    body: "Hybrid neuro-symbolic marine surveillance pipeline. Pairs ResNet-34 U-Net Sentinel-1 segmentation with OpenDrift MetOcean hindcasting and 6-factor AIS vessel attribution.",
    linkLabel: "Explore MariScope Pipeline",
    href: "https://github.com/skcode1/Oil-Spill-Detection-Pipeline",
  },
];

const COMPACT_INDEX_ROWS: CompactIndexRow[] = [
  {
    slug: "nldb-engine",
    project: "NLDB Engine",
    metric: "SHA-256",
    description: "state-bound SQL approvals & AST guardrails",
    href: "https://github.com/skcode1",
    highlighted: false,
  },
  {
    slug: "equiscale",
    project: "EquiScale (DevTrails)",
    metric: "Top 100",
    description: "nationally out of 4,400+ teams with Markov pricing",
    href: "https://github.com/skcode1/DevTrails-Hackathon",
    highlighted: true,
  },
  {
    slug: "enterprise-logistics",
    project: "VIREX LOGI",
    metric: "Monte Carlo",
    description: "probabilistic ETA routing over OSRM & Spring Boot",
    href: "https://github.com/skcode1/LMS",
    highlighted: false,
  },
];

export function FeaturedWork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="work"
        aria-labelledby="work-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        {/* Section Header Row */}
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="work-heading"
            className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--fg)] sm:text-[44px]"
          >
            Clean architecture.{" "}
            <span className="text-[var(--accent)]">Real systems.</span>
          </h2>

          <p className="font-mono text-[13px] text-[var(--muted)] tabular-nums">
            <strong className="font-semibold text-[var(--fg)]">
              9.94 CGPA
            </strong>{" "}
            · B.Tech CSE @ SRMIST
          </p>
        </div>

        {/* Two Side-by-Side Flagship Metric Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FLAGSHIP_CARDS.map((card) => (
            <motion.article
              key={card.title}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ type: "spring", stiffness: 340, damping: 30 }}
              className="relative flex flex-col justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)]/45 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-9"
            >
              {/* Index Badge */}
              <span
                aria-hidden="true"
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-2)] font-mono text-xs font-medium text-[var(--fg)] tabular-nums"
              >
                {card.number}
              </span>

              <div>
                <div className="mb-3 flex items-center gap-2 pr-12">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
                    {card.eyebrow}
                  </span>
                </div>

                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  {card.title}
                </h3>

                <div className="my-6 flex flex-wrap items-center gap-4">
                  <span className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-[var(--accent)] tabular-nums sm:text-[52px]">
                    {card.metric}
                  </span>
                  <p className="max-w-[195px] text-[13px] leading-[1.4] text-[var(--muted)]">
                    {card.descriptor}
                  </p>
                </div>

                <p className="text-[14px] leading-[1.6] text-[var(--fg-body)]">
                  {card.body}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 border-b border-[var(--fg)] pb-[2px] text-[13px] font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>{card.linkLabel}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                </a>

                <Link
                  href={`/work/${card.slug}#${card.slug}:architecture`}
                  className="font-mono text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  Architecture SVG →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Project Index Rows */}
        <div className="mt-8 space-y-1.5">
          {COMPACT_INDEX_ROWS.map((row) => (
            <div
              key={row.project}
              className={`group grid grid-cols-1 gap-3 rounded-[14px] border border-[var(--line)] px-5 py-5 transition-colors duration-150 hover:border-[var(--accent)]/40 hover:bg-[var(--surface-hover)] sm:px-7 sm:py-[22px] md:grid-cols-[1.2fr_0.9fr_1.6fr_auto] md:items-center md:gap-4 ${
                row.highlighted ? "bg-[var(--surface)]" : "bg-[var(--bg)]"
              }`}
            >
              <div className="text-[16px] font-semibold text-[var(--fg)]">
                {row.project}
              </div>

              <div className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-[var(--fg)] tabular-nums sm:text-[26px]">
                {row.metric}
              </div>

              <div className="text-[13px] text-[var(--muted)]">
                {row.description}
              </div>

              <div className="flex items-center justify-start gap-4 md:justify-end">
                <Link
                  href={`/work/${row.slug}`}
                  className="font-mono text-xs text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  Case study
                </Link>
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${row.project} on GitHub`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface-2)] text-[15px] text-[var(--fg)] transition-transform duration-150 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                >
                  ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
