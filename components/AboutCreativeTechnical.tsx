"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const CREATIVE_POSTERS = [
  {
    src: "/images/Instagram story - 26.png",
    title: "Eid Al-Fitr",
  },
  {
    src: "/images/Instagram post - 95.png",
    title: "World Humanitarian Day",
  },
  {
    src: "/images/Group 3016373.png",
    title: "World Music Day",
  },
  {
    src: "/images/Instagram post - 98.png",
    title: "World Humanitarian Day — Heroes",
  },
  {
    src: "/images/Instagram story - 40.png",
    title: "World Intellectual Property Day",
  },
  {
    src: "/images/Group 3016499.png",
    title: "World No Tobacco Day",
  },
  {
    src: "/images/Instagram story - 35.png",
    title: "Happy Vishu 2026",
  },
  {
    src: "/images/Instagram story - 27(1).png",
    title: "Eid Mubarak",
  },
  {
    src: "/images/Instagram story - 47.png",
    title: "International Chess Day",
  },
] as const;

const INFILTRIX_GRID_SRC = "/images/Group 3016501.png";
const VASTOS_BOARD_SRC = "/images/Group 3016500.png";
const NLDB_SPREAD_SRC =
  "/images/Handwritten LLM Database Systems Cheat Sheet.png";

export function AboutCreativeTechnical() {
  const shouldReduceMotion = useReducedMotion();
  const [posterIndex, setPosterIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  );

  const prevPoster = () => {
    setDirection(-1);
    setPosterIndex(
      (i) => (i - 1 + CREATIVE_POSTERS.length) % CREATIVE_POSTERS.length
    );
  };

  const nextPoster = () => {
    setDirection(1);
    setPosterIndex((i) => (i + 1) % CREATIVE_POSTERS.length);
  };

  useEffect(() => {
    if (!lightbox) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox]);

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-20 px-[5%] pb-8 pt-6 sm:px-10 lg:px-[72px] xl:px-[96px]">
      {/* CREATIVE. SECTION */}
      <section aria-labelledby="creative-heading" className="flex flex-col gap-6">
        <h2
          id="creative-heading"
          className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[var(--fg)]"
        >
          Creative.
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {/* Slot 1: Infiltrix Grid */}
          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: INFILTRIX_GRID_SRC,
                alt: "Infiltrix design grid — 6 launch posters",
              })
            }
            aria-label="Expand Infiltrix design grid"
            className="group relative aspect-square w-full overflow-hidden rounded-[12px] border border-black/10 bg-[#929598] shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] dark:border-white/15"
          >
            <Image
              src={INFILTRIX_GRID_SRC}
              alt="Infiltrix design grid"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>

          {/* Slot 2: Vastos Brand Board */}
          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: VASTOS_BOARD_SRC,
                alt: "Vastos brand board and Instagram carousel mockups",
              })
            }
            aria-label="Expand Vastos brand board"
            className="group relative aspect-square w-full overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] dark:border-white/15"
          >
            <Image
              src={VASTOS_BOARD_SRC}
              alt="Vastos brand board and carousel"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </button>

          {/* Slot 3: Interactive 9-Poster Carousel */}
          <div className="relative aspect-square w-full overflow-hidden rounded-[12px] border border-black/10 bg-[#DFD7CE]/40 shadow-[0_10px_24px_rgba(0,0,0,0.08)] dark:border-white/15 dark:bg-white/5">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={posterIndex}
                custom={direction}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 42 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -42 }
                }
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -350) {
                    nextPoster();
                  } else if (info.offset.x > 50 || info.velocity.x > 350) {
                    prevPoster();
                  }
                }}
                onClick={() =>
                  setLightbox({
                    src: CREATIVE_POSTERS[posterIndex].src,
                    alt: CREATIVE_POSTERS[posterIndex].title,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") nextPoster();
                  else if (e.key === "ArrowLeft") prevPoster();
                  else if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightbox({
                      src: CREATIVE_POSTERS[posterIndex].src,
                      alt: CREATIVE_POSTERS[posterIndex].title,
                    });
                  }
                }}
                aria-label={`Expand ${CREATIVE_POSTERS[posterIndex].title} poster (${posterIndex + 1} of ${CREATIVE_POSTERS.length})`}
                className="relative h-full w-full cursor-grab touch-pan-y select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] active:cursor-grabbing"
              >
                <Image
                  src={CREATIVE_POSTERS[posterIndex].src}
                  alt={CREATIVE_POSTERS[posterIndex].title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 33vw"
                  draggable={false}
                  className="pointer-events-none select-none object-contain p-1.5"
                />
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              aria-label="Previous poster"
              onClick={(e) => {
                e.stopPropagation();
                prevPoster();
              }}
              className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#1A1918] shadow-md backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next poster"
              onClick={(e) => {
                e.stopPropagation();
                nextPoster();
              }}
              className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#1A1918] shadow-md backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Counter Pill */}
            <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums">
              {posterIndex + 1} / {CREATIVE_POSTERS.length}
            </span>

            {/* Dot Indicators */}
            <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-sm">
              {CREATIVE_POSTERS.map((poster, idx) => (
                <button
                  key={poster.src}
                  type="button"
                  aria-label={`View poster ${idx + 1}: ${poster.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDirection(idx >= posterIndex ? 1 : -1);
                    setPosterIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    idx === posterIndex
                      ? "w-4 bg-white"
                      : "w-1.5 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL. SECTION */}
      <section aria-labelledby="technical-heading" className="flex flex-col gap-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="technical-heading"
            className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[var(--fg)]"
          >
            Technical.
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
            NLDB Engine · Pages 1/2 &amp; 2/2
          </p>
        </div>

        {/* Full 2-Page Open Spiral Notebook Spread (1536×1024 exact aspect) */}
        <button
          type="button"
          onClick={() =>
            setLightbox({
              src: NLDB_SPREAD_SRC,
              alt: "NLDB Engine — An LLM-Driven Natural Language Database Engine with Cryptographic HITL Concurrency Control (Pages 1/2 and 2/2)",
            })
          }
          aria-label="Expand NLDB Engine architecture notebook spread"
          className="group relative aspect-[1536/1024] w-full overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] dark:border-white/15"
        >
          <Image
            src={NLDB_SPREAD_SRC}
            alt="NLDB Engine — An LLM-Driven Natural Language Database Engine with Cryptographic HITL Concurrency Control (Pages 1/2 and 2/2)"
            fill
            sizes="(max-width: 1440px) 92vw, 1248px"
            className="object-contain transition-transform duration-300 group-hover:scale-[1.008]"
          />
        </button>
      </section>

      {/* Full-Screen Lightbox Preview */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="creative-technical-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { scale: 0.92, opacity: 0 }
              }
              animate={{ scale: 1, opacity: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { scale: 0.92, opacity: 0 }
              }
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-[1040px] overflow-auto rounded-[16px] bg-white p-2 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightbox(null)}
                className="sticky right-2 top-2 z-10 float-right flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" />
              </button>
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1536}
                height={1536}
                className="h-auto w-full rounded-[10px] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
