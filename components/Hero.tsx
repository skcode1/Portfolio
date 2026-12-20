import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyButton } from "@/components/CopyButton";
import { LiveClock } from "@/components/LiveClock";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-container px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14"
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Tile 1: Main Thesis (8 cols) */}
        <div className="flex flex-col justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-card sm:p-8 lg:col-span-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-pill border border-line-strong bg-surface-2 px-3 py-1">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-fg">
                {PROFILE.status}
              </span>
            </div>

            <p className="type-mono-label mt-6 text-muted">
              {PROFILE.name} · {PROFILE.role}
            </p>

            <h1
              id="hero-heading"
              className="type-display mt-3 max-w-[16ch] text-fg"
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-[58ch] text-base text-muted sm:text-[1.0625rem]">
              {PROFILE.heroSubheadline}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-pill bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity duration-150 hover:opacity-90"
            >
              <span>View case studies</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <CopyButton
              value={PROFILE.email}
              label={`Copy ${PROFILE.email}`}
              copiedLabel="Copied email"
              className="rounded-pill px-4 py-2.5 text-sm"
            />
          </div>
        </div>

        {/* Tile 2: Portrait (4 cols, spans 2 rows on desktop) */}
        <div className="flex flex-col justify-between overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-3 shadow-card lg:col-span-4 lg:row-span-2">
          <div className="relative aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--surface-2)] mx-auto">
            <Image
              src="/soumik-hero.webp"
              alt="Portrait of Soumik Kar, AI and Full-Stack Engineer"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 360px"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between px-1.5 pb-1 font-mono text-xs text-muted">
            <span>{PROFILE.location}</span>
            <span>SRMIST CSE &apos;28</span>
          </div>
        </div>

        {/* Tile 3: Live IST Clock (4 cols) */}
        <div className="flex flex-col justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-card lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <span className="type-mono-label text-muted">
              {PROFILE.location}
            </span>
            <span className="font-mono text-xs text-accent">
              {PROFILE.timezoneLabel}
            </span>
          </div>
          <div className="mt-4">
            <LiveClock />
          </div>
        </div>

        {/* Tile 4: Quick Install Snippet (4 cols) */}
        <div className="flex flex-col justify-between rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-card lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <span className="type-mono-label inline-flex items-center gap-1.5 text-muted">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PyPI Package</span>
            </span>
            <span className="font-mono text-xs text-muted">
              &lt; 50 MB · ONNX
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 rounded-tag border border-line bg-surface-2 px-3 py-2">
            <code className="truncate font-mono text-[0.8125rem] text-fg">
              $ {PROFILE.installCommand}
            </code>
            <CopyButton
              value={PROFILE.installCommand}
              label="Copy"
              iconOnly
              className="shrink-0 border-0 bg-transparent px-1.5 py-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
