"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { PRINCIPLE_SETS } from "@/data/principles";
import { TechMarquee } from "@/components/TechMarquee";

const CARD_SURFACES = [
  { bg: "/images/Rectangle 132.png", isLightBg: true },
  { bg: "/images/Rectangle 133.png", isLightBg: false },
  { bg: "/images/Rectangle 134.png", isLightBg: false },
  { bg: "/images/Rectangle 135.png", isLightBg: false },
] as const;

export function Principles() {
  const shouldReduceMotion = useReducedMotion();
  const [setIndex, setSetIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSetIndex((prev) => (prev + 1) % PRINCIPLE_SETS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSet = PRINCIPLE_SETS[setIndex];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="lab"
        aria-labelledby="principles-heading"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="mx-auto max-w-[1440px] scroll-mt-24 px-[5%] pb-8 pt-8 sm:px-10 sm:pt-10 lg:px-[72px] xl:px-[96px]"
      >
        {/* Header + subtle project indicator dots */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5A3A22] dark:text-[#C89B74]">
              Engineering Telemetry · {activeSet.project}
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

          {/* Minimal clickable indicators to jump between project sets */}
          <div
            role="tablist"
            aria-label="Project operating principle sets"
            className="flex items-center gap-2 pb-1"
          >
            {PRINCIPLE_SETS.map((item, i) => (
              <button
                key={item.project}
                type="button"
                role="tab"
                aria-selected={i === setIndex}
                onClick={() => setSetIndex(i)}
                aria-label={`Show ${item.project} principles`}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  i === setIndex
                    ? "w-6 bg-[#5A3A22] dark:bg-[#C89B74]"
                    : "w-1.5 bg-[#5A3A22]/25 hover:bg-[#5A3A22]/50 dark:bg-white/20 dark:hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 4 Metallic Gradient Cards (Rectangle 132–135 backgrounds kept constant) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeSet.cards.map((card, idx) => {
            const surface = CARD_SURFACES[idx] ?? CARD_SURFACES[0];
            return (
              <div
                key={card.index}
                className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[14px] border border-black/10 p-6 shadow-[0_6px_20px_rgba(0,0,0,0.08)] dark:border-white/15"
              >
                {/* Background metallic gradient asset (same in Light & Dark Mode) */}
                <Image
                  src={surface.bg}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="pointer-events-none select-none object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Subtle readability scrim on darker cards */}
                {!surface.isLightBg && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-black/50"
                  />
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${setIndex}-${card.index}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.15 : 0.35,
                      delay: shouldReduceMotion ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 flex h-full flex-col justify-between"
                  >
                    <div className="flex flex-col gap-3">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-[0.08em] ${
                          surface.isLightBg ? "text-[#3D2B1F]" : "text-white/90"
                        }`}
                      >
                        {card.index}
                      </span>

                      <h3
                        className={`font-sans text-[17px] font-semibold leading-snug tracking-[-0.01em] ${
                          surface.isLightBg ? "text-[#14110F]" : "text-white"
                        }`}
                      >
                        {card.title}
                      </h3>

                      <p
                        className={`font-sans text-[13.5px] leading-relaxed ${
                          surface.isLightBg ? "text-[#2D221A]" : "text-white/90"
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>

                    {/* Bottom Metric Pill */}
                    <div
                      className={`mt-6 rounded-[8px] px-3 py-2 font-mono text-[11px] leading-snug backdrop-blur-sm ${
                        surface.isLightBg
                          ? "border border-black/10 bg-black/[0.06] text-[#1A1410]"
                          : "border border-white/20 bg-black/35 text-white"
                      }`}
                    >
                      {card.badge}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            );
          })}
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

      {/* Moving Skills Banner — divider BELOW Operating Principles. */}
      <div className="my-8 w-full py-2">
        <TechMarquee />
      </div>
    </MotionConfig>
  );
}
