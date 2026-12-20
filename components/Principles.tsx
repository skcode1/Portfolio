"use client";

import { useState } from "react";
import Link from "next/link";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { FLAGSHIP_PROJECTS } from "@/data/projects";

const MARQUEE_TRACKS = [
  "LOCAL-FIRST ONNX INFERENCE",
  "FASTMCP AGENT TOOLING",
  "SENTINEL-1 SAR & METOCEAN AI",
  "GEMINI RAG & AGENTIC WORKSHOPS",
] as const;

const PRINCIPLE_RULES = [
  {
    number: "01",
    title: "Keep the runtime small.",
    detail: "clarify-ai ships under 50 MB without PyTorch.",
    proof: "< 50 MB PyPI footprint · PyTorch-free",
  },
  {
    number: "02",
    title: "Bound the resources.",
    detail: "Tiled inference caps peak RAM under 2 GB on 4K images.",
    proof: "256×256 overlap tiles · < 2 GB peak RAM on 4K",
  },
  {
    number: "03",
    title: "Verify before trusting.",
    detail: "SHA-256 on models and on query state.",
    proof: "Atomic model cache & lock-free HITL hashing",
  },
  {
    number: "04",
    title: "Block unsafe actions at the edge.",
    detail: "AST and regex guardrails in NLDB Engine.",
    proof: "Pre-execution SQL AST validation + RedisStack cache",
  },
] as const;

export function Principles() {
  const [activeRule, setActiveRule] = useState<string>("01");
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="lab"
        aria-labelledby="principles-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
      >
        {/* Top Edge: Subtle Horizontal Telemetry Marquee Ribbon */}
        <div className="marquee-wrapper mb-10 overflow-hidden border-y border-[var(--line)] bg-[var(--surface-2)]/50 py-2.5">
          {shouldReduceMotion ? (
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              {MARQUEE_TRACKS.map((track) => (
                <span key={track}>• {track}</span>
              ))}
            </div>
          ) : (
            <div className="animate-telemetry-marquee font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-center gap-8 pr-8"
                >
                  {MARQUEE_TRACKS.map((track) => (
                    <span
                      key={`${dup}-${track}`}
                      className="inline-flex items-center gap-8 whitespace-nowrap"
                    >
                      <span>{track}</span>
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        •
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="type-mono-label text-[var(--muted)]">
              Engineering Telemetry
            </p>
            <h2
              id="principles-heading"
              className="type-h2 mt-2 text-[var(--fg)]"
            >
              Operating Principles
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--muted)]">
            Hover or focus any rule to inspect its proof metric
          </p>
        </div>

        {/* Interactive Principles Grid (01-04) */}
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLE_RULES.map((rule) => {
            const isHighlighted = activeRule === rule.number;
            return (
              <li
                key={rule.number}
                tabIndex={0}
                onMouseEnter={() => setActiveRule(rule.number)}
                onFocus={() => setActiveRule(rule.number)}
                className={`group flex cursor-default flex-col justify-between rounded-[14px] border bg-[var(--surface)] p-5 transition-all duration-200 focus:outline-none dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${
                  isHighlighted
                    ? "-translate-y-1 border-[var(--accent)]/60"
                    : "border-[var(--line)] hover:border-[var(--accent)]/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isHighlighted
                          ? "text-[var(--accent)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {rule.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isHighlighted
                          ? "bg-[var(--accent)]"
                          : "bg-[var(--line-strong)]"
                      }`}
                    />
                  </div>

                  <h3 className="mt-3 text-[15px] font-semibold text-[var(--fg)]">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {rule.detail}
                  </p>
                </div>

                <div
                  className={`mt-4 rounded-lg border px-3 py-2 font-mono text-[11px] transition-colors ${
                    isHighlighted
                      ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--fg)]"
                      : "border-[var(--line)] bg-[var(--surface-2)] text-[var(--muted)]"
                  }`}
                >
                  {rule.proof}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Architecture Deep-Dive Links */}
        <div className="mt-6 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:px-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="type-mono-label text-[var(--muted)]">
              Interactive Architecture Diagrams
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {FLAGSHIP_PROJECTS.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}#architecture`}
                  className="group inline-flex items-center gap-1 text-[13px] font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    {project.number}
                  </span>
                  <span>{project.title}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
