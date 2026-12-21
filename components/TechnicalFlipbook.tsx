"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { TECHNICAL_PAGES, type TechnicalPage } from "@/data/about-media";

export function TechnicalFlipbook() {
  const shouldReduceMotion = useReducedMotion();
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [zoomLevel, setZoomLevel] = useState<1 | 1.5 | 2>(1);
  const [lightbox, setLightbox] = useState<TechnicalPage | null>(null);

  const openLightbox = (page: TechnicalPage) => {
    setZoomLevel(1);
    setLightbox(page);
  };

  const prevPage = () => {
    setDirection(-1);
    setPageIndex(
      (i) => (i - 1 + TECHNICAL_PAGES.length) % TECHNICAL_PAGES.length
    );
  };

  const nextPage = () => {
    setDirection(1);
    setPageIndex((i) => (i + 1) % TECHNICAL_PAGES.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === "Escape") setLightbox(null);
        return;
      }
      if (e.key === "ArrowRight") {
        setDirection(1);
        setPageIndex((i) => (i + 1) % TECHNICAL_PAGES.length);
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setPageIndex(
          (i) => (i - 1 + TECHNICAL_PAGES.length) % TECHNICAL_PAGES.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox]);

  const activePage = TECHNICAL_PAGES[pageIndex];
  const totalLabel = String(TECHNICAL_PAGES.length).padStart(2, "0");

  return (
    <div className="flex flex-col gap-5 bg-transparent">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5A3A22] dark:text-[#C89B74]">
          {activePage.index} / {totalLabel} · {activePage.title} —{" "}
          {activePage.pageLabel}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openLightbox(activePage)}
            aria-label="Zoom technical page"
            className="p-1 text-[var(--fg)]/70 transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={prevPage}
            aria-label="Previous technical page"
            className="p-1 text-[var(--fg)]/70 transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={nextPage}
            aria-label="Next technical page"
            className="p-1 text-[var(--fg)]/70 transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Single-page crop: each 1536×1024 source holds two exact 768×1024 (3:4) pages */}
      <div className="relative mx-auto w-full max-w-[780px] overflow-hidden border-0 bg-transparent p-0 shadow-none">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activePage.id}
            custom={direction}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * 14 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * -14 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={() => openLightbox(activePage)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(activePage);
              }
            }}
            aria-label={`Expand ${activePage.title} — ${activePage.pageLabel}`}
            className="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Image
              src={activePage.src}
              alt={`${activePage.title} — ${activePage.pageLabel}`}
              fill
              priority
              quality={100}
              unoptimized
              sizes="(max-width: 780px) 92vw, 780px"
              className={
                activePage.side === "left"
                  ? "object-cover object-left"
                  : "object-cover object-right"
              }
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="technical-page-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.title} — ${lightbox.pageLabel}`}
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
              className="relative max-h-[92dvh] w-full max-w-[920px] overflow-auto rounded-[16px] bg-white p-2 shadow-2xl"
            >
              <div className="sticky inset-x-0 top-0 z-10 flex items-center justify-between gap-2 pb-1">
                <div
                  role="group"
                  aria-label="Zoom level"
                  className="inline-flex items-center gap-1 rounded-full bg-black/75 p-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm"
                >
                  {([1, 1.5, 2] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={zoomLevel === level}
                      onClick={() => setZoomLevel(level)}
                      className={`rounded-full px-2.5 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        zoomLevel === level
                          ? "bg-white text-black"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {level}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Close zoom"
                  onClick={() => setLightbox(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                className="relative mt-1 aspect-[3/4] origin-top-left overflow-hidden rounded-[10px] transition-[width] duration-200"
                style={{ width: `${zoomLevel * 100}%` }}
              >
                <Image
                  src={lightbox.src}
                  alt={`${lightbox.title} — ${lightbox.pageLabel}`}
                  fill
                  quality={100}
                  unoptimized
                  sizes="100vw"
                  className={
                    lightbox.side === "left"
                      ? "object-cover object-left"
                      : "object-cover object-right"
                  }
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
