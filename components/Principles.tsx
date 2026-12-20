"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig } from "framer-motion";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { TechMarquee } from "@/components/TechMarquee";

const OPERATING_PRINCIPLES = [
  {
    num: "01",
    title: "Keep the runtime small.",
    desc: "clarify-ai ships under 50 MB without PyTorch.",
    metric: "< 50 MB PyPI footprint · PyTorch-free",
    bg: "/images/Rectangle 132.png",
    isLightBg: true,
  },
  {
    num: "02",
    title: "Bound the resources.",
    desc: "Tiled inference caps peak RAM under 2 GB on 4K images.",
    metric: "256×256 overlap tiles · < 2 GB peak RAM on 4K",
    bg: "/images/Rectangle 133.png",
    isLightBg: false,
  },
  {
    num: "03",
    title: "Verify before trusting.",
    desc: "SHA-256 on models and on query state.",
    metric: "Atomic model cache & lock-free HITL hashing",
    bg: "/images/Rectangle 134.png",
    isLightBg: false,
  },
  {
    num: "04",
    title: "Block unsafe actions at the edge.",
    desc: "AST and regex guardrails in NLDB Engine.",
    metric: "Pre-execution SQL AST validation + RedisStack cache",
    bg: "/images/Rectangle 135.png",
    isLightBg: false,
  },
] as const;

export function Principles() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Full-width moving skills divider (replaces the old solid horizontal line) */}
      <div className="my-8 w-full py-2">
        <TechMarquee />
      </div>

      <section
        id="lab"
        aria-labelledby="principles-heading"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-[5%] pb-16 pt-4 sm:px-10 sm:pb-20 lg:px-[72px] xl:px-[96px]"
      >
        <div className="mb-8">
          <p className="type-mono-label text-[var(--muted)]">
            Engineering Telemetry
          </p>
          <h2
            id="principles-heading"
            className="type-h2 mt-2 text-[var(--fg)]"
          >
            Operating{" "}
            <span className="text-[#5A3A22] dark:text-[#C89B74]">
              Principles.
            </span>
          </h2>
        </div>

        {/* Operating Principles Cards with Rectangle 132–135 Metallic Gradient Backgrounds */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OPERATING_PRINCIPLES.map((item) => (
            <div
              key={item.num}
              className="group relative flex min-h-[248px] flex-col justify-between overflow-hidden rounded-[14px] border border-black/10 p-6 shadow-[0_6px_20px_rgba(0,0,0,0.08)] dark:border-white/15"
            >
              {/* Background metallic gradient asset (same in Light & Dark Mode) */}
              <Image
                src={item.bg}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="pointer-events-none select-none object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />

              {/* Subtle readability scrim on darker cards */}
              {!item.isLightBg && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-black/50"
                />
              )}

              {/* Card Content */}
              <div className="relative z-10 flex flex-col gap-3">
                <span
                  className={`font-mono text-[11px] font-bold tracking-[0.08em] ${
                    item.isLightBg ? "text-[#3D2B1F]" : "text-white/90"
                  }`}
                >
                  {item.num}
                </span>

                <h3
                  className={`font-sans text-[17px] font-semibold leading-snug tracking-[-0.01em] ${
                    item.isLightBg ? "text-[#14110F]" : "text-white"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`font-sans text-[13.5px] leading-relaxed ${
                    item.isLightBg ? "text-[#2D221A]" : "text-white/90"
                  }`}
                >
                  {item.desc}
                </p>
              </div>

              {/* Bottom Metric Pill */}
              <div
                className={`relative z-10 mt-6 rounded-[8px] px-3 py-2 font-mono text-[11px] leading-snug backdrop-blur-sm ${
                  item.isLightBg
                    ? "border border-black/10 bg-black/[0.06] text-[#1A1410]"
                    : "border border-white/20 bg-black/35 text-white"
                }`}
              >
                {item.metric}
              </div>
            </div>
          ))}
        </div>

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
                    className="inline-block transition-transform duration-150 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]"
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
