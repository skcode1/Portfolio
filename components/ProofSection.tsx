import Link from "next/link";

interface FeaturedOutcome {
  title: string;
  metric: string;
  metricDetail: string;
  metricDetailMaxWidth: string;
  summary: string;
  ctaLabel: string;
  href: string;
}

interface LedgerRow {
  title: string;
  spec: string;
  context: string;
  href: string;
  tinted: boolean;
}

const FEATURED_OUTCOMES: FeaturedOutcome[] = [
  {
    title: "Clarify-AI",
    metric: "<50 MB",
    metricDetail: "PyTorch-free local inference runtime",
    metricDetailMaxWidth: "max-w-[160px]",
    summary:
      "ONNX Runtime and OpenCV upscaling with overlap-blended 256×256 tiling, SHA-256 model caching, and a 4-tool FastMCP agent server.",
    ctaLabel: "View Clarify-AI",
    href: "/projects/clarify-ai",
  },
  {
    title: "EquiScale",
    metric: "Top 100",
    metricDetail: "of 4,400+ teams at Guidewire DevTrails",
    metricDetailMaxWidth: "max-w-[170px]",
    summary:
      "Parametric insurance pricing for gig workers using a 4-state Markov chain, exact PMF VaR, entropy loading, and zero-computation fraud checks.",
    ctaLabel: "View EquiScale",
    href: "/projects/equiscale",
  },
];

const OUTCOME_LEDGER: LedgerRow[] = [
  {
    title: "Maritime Oil Spill Detection",
    spec: "ResNet-34 + RK2",
    context: "Sentinel-1 SAR to ranked AIS vessels",
    href: "/projects/maritime-oil-spill",
    tinted: false,
  },
  {
    title: "DeFy'26 Hackathon",
    spec: "Finalist",
    context: "among 30+ teams at VIT Chennai",
    href: "/projects",
    tinted: true,
  },
  {
    title: "NLDB Engine",
    spec: "SHA-256 + AST",
    context: "lock-free guarded natural-language SQL",
    href: "/projects/nldb-engine",
    tinted: false,
  },
];

export function ProofSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-[5%] py-20 sm:px-10 lg:px-[72px] lg:py-24 xl:px-[96px]"
    >
      {/* 1. Section Header Row */}
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <h2
          id="work-heading"
          className="font-sans text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--fg)]"
        >
          Clean architecture.{" "}
          <span className="text-[var(--accent)]">Real systems.</span>
        </h2>
        <p className="font-mono text-[12.5px] text-[var(--muted)]">
          <span className="font-semibold text-[var(--fg)]">9.94 CGPA</span> ·
          B.Tech CSE @ SRMIST
        </p>
      </div>

      {/* 2. Top 2-Column Featured Outcome Cards */}
      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {FEATURED_OUTCOMES.map((item) => (
          <article
            key={item.title}
            className="flex min-h-[230px] flex-col justify-between bg-[var(--surface-2)]/75 p-7 sm:p-8 dark:border dark:border-[var(--line)] dark:bg-[var(--surface)]"
          >
            <div>
              <h3 className="text-[18px] font-medium text-[var(--fg)]">
                {item.title}
              </h3>

              <div className="my-5 flex items-center gap-4">
                <span className="font-sans text-[clamp(2.5rem,4.5vw,3.5rem)] font-normal leading-none tracking-[-0.03em] text-[var(--accent)] tabular-nums">
                  {item.metric}
                </span>
                <p
                  className={`${item.metricDetailMaxWidth} text-[13px] leading-[1.45] text-[var(--muted)]`}
                >
                  {item.metricDetail}
                </p>
              </div>

              <p className="max-w-[440px] text-[13.5px] leading-[1.55] text-[var(--muted)]">
                {item.summary}
              </p>
            </div>

            <Link
              href={item.href}
              className="mt-6 inline-flex w-fit items-center gap-1 border-b border-[var(--fg)]/40 pb-0.5 text-[13px] font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <span>{item.ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>

      {/* 3. Bottom 3-Row Alternating Ledger */}
      <div className="flex flex-col">
        {OUTCOME_LEDGER.map((row) => (
          <Link
            key={row.title}
            href={row.href}
            className={`group grid grid-cols-1 items-center gap-2 px-5 py-4 transition-colors duration-200 hover:bg-[var(--surface-hover)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:grid-cols-[1.4fr_1fr_1.4fr_auto] sm:gap-4 ${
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
      </div>
    </section>
  );
}
