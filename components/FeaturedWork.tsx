interface FlagshipMetricCard {
  title: string;
  metric: string;
  descriptor: string;
  body: string;
  linkLabel: string;
  href: string;
}

interface CompactIndexRow {
  project: string;
  metric: string;
  description: string;
  href: string;
  highlighted?: boolean;
}

const FLAGSHIP_CARDS: FlagshipMetricCard[] = [
  {
    title: "Clarify AI",
    metric: "<50 MB",
    descriptor: "PyTorch-free local runtime capping RAM under 2 GB on 4K images",
    body: "Zero-config local image upscaling and restoration on PyPI. Ships a multi-model ONNX registry (SPAN, GFPGAN) with CUDA/CoreML routing and an async FastMCP agent server.",
    linkLabel: "View Clarify on PyPI & GitHub",
    href: "https://github.com/skcode1/Clarify",
  },
  {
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
    project: "NLDB Engine",
    metric: "SHA-256",
    description: "state-bound SQL approvals & AST guardrails",
    href: "https://github.com/skcode1",
    highlighted: false,
  },
  {
    project: "EquiScale (DevTrails)",
    metric: "Top 100",
    description: "nationally out of 4,400+ teams with Markov pricing",
    href: "https://github.com/skcode1/DevTrails-Hackathon",
    highlighted: true,
  },
  {
    project: "VIREX LOGI",
    metric: "Monte Carlo",
    description: "probabilistic ETA routing over OSRM & Spring Boot",
    href: "https://github.com/skcode1/LMS",
    highlighted: false,
  },
];

export function FeaturedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1120px] scroll-mt-20 px-6 pb-16 pt-6 sm:pb-24"
    >
      {/* Section Header Row */}
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <h2
          id="work-heading"
          className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[44px]"
        >
          Clean architecture.{" "}
          <span className="text-[var(--accent-primary)]">Real systems.</span>
        </h2>

        <p className="text-[13px] text-[var(--text-secondary)] tabular-nums">
          <strong className="font-semibold text-[var(--text-primary)]">
            9.94 CGPA
          </strong>{" "}
          · B.Tech CSE @ SRMIST
        </p>
      </div>

      {/* Two Side-by-Side Flagship Metric Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FLAGSHIP_CARDS.map((card) => (
          <article
            key={card.title}
            className="flex flex-col justify-between rounded-[4px] bg-[var(--bg-surface)] p-7 sm:p-9"
          >
            <div>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {card.title}
              </h3>

              <div className="my-6 flex flex-wrap items-center gap-4">
                <span className="text-[40px] font-semibold leading-none tracking-[-0.03em] text-[var(--accent-primary)] tabular-nums sm:text-[56px]">
                  {card.metric}
                </span>
                <p className="max-w-[190px] text-[13px] leading-[1.4] text-[var(--text-secondary)]">
                  {card.descriptor}
                </p>
              </div>

              <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                {card.body}
              </p>
            </div>

            <div>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-1 border-b border-[var(--text-primary)] pb-[2px] text-[13px] font-medium text-[var(--text-primary)] transition-opacity duration-150 hover:opacity-80"
              >
                <span>{card.linkLabel}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                >
                  ↗
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Compact Project Index Rows */}
      <div className="mt-8 space-y-1">
        {COMPACT_INDEX_ROWS.map((row) => (
          <a
            key={row.project}
            href={row.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group grid grid-cols-1 gap-2 rounded-[4px] px-5 py-5 transition-colors duration-150 hover:bg-[var(--bg-surface-hover)] sm:px-7 sm:py-[22px] md:grid-cols-[1.2fr_1fr_1.6fr_auto] md:items-center md:gap-4 ${
              row.highlighted
                ? "bg-[var(--bg-surface)]"
                : "bg-[var(--bg-canvas)]"
            }`}
          >
            <div className="text-[16px] font-semibold text-[var(--text-primary)]">
              {row.project}
            </div>

            <div className="text-[24px] font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] tabular-nums sm:text-[28px]">
              {row.metric}
            </div>

            <div className="text-[13px] text-[var(--text-secondary)]">
              {row.description}
            </div>

            <div className="flex items-center justify-end">
              <span
                aria-hidden="true"
                className="inline-block text-[16px] text-[var(--text-primary)] transition-transform duration-150 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              >
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
