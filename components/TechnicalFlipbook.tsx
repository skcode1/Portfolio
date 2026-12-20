"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

const BOOK_SPREADS = [
  {
    id: "gig-worker-insurance",
    title: "Weekly Income Insurance — Gig Worker Pricing Model",
    src: "/images/Notebook Blueprints for Gig Worker Insurance.png",
  },
  {
    id: "voxpay",
    title: "VoxPay — Voice-Powered Payments Assistant",
    src: "/images/VoxPay Voice-Powered Finance Blueprint.png",
  },
  {
    id: "clarify-ai-mcp",
    title: "Clarify-AI-MCP — Zero-Config Image Upscaler & MCP",
    src: "/images/Clarify-AI-MCP Notebook Cheat Sheet.png",
  },
  {
    id: "clarify-ai",
    title: "Clarify-AI — Image Enhancement & Super Resolution",
    src: "/images/Clarify-AI Notebook Product Brief.png",
  },
  {
    id: "virex-logi",
    title: "Virex Logi — Logistics Management System",
    src: "/images/Virex Logi Technical Notebook Overview.png",
  },
  {
    id: "maritime-oil-spill",
    title: "Maritime Oil Spill Detection & AIS Attribution Pipeline",
    src: "/images/Maritime Oil Spill Detection Blueprint.png",
  },
] as const;

const FLIP_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0.75,
    rotateY: dir > 0 ? 78 : -78,
    scale: 0.98,
    boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
    boxShadow: "0 0px 0px rgba(0,0,0,0)",
  },
  exit: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? -85 : 85,
    scale: 0.96,
    boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
  }),
};

const REDUCED_VARIANTS = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export function TechnicalFlipbook() {
  const shouldReduceMotion = useReducedMotion();
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null
  );

  const flipNext = () => {
    setPageIndex((i) => {
      if (i >= BOOK_SPREADS.length - 1) return i;
      setDirection(1);
      return i + 1;
    });
  };

  const flipPrev = () => {
    setPageIndex((i) => {
      if (i <= 0) return i;
      setDirection(-1);
      return i - 1;
    });
  };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === "Escape") setLightbox(null);
        return;
      }
      if (e.key === "ArrowRight") {
        setPageIndex((i) => {
          if (i >= BOOK_SPREADS.length - 1) return i;
          setDirection(1);
          return i + 1;
        });
      } else if (e.key === "ArrowLeft") {
        setPageIndex((i) => {
          if (i <= 0) return i;
          setDirection(-1);
          return i - 1;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  // Body scroll lock while zoom lightbox is open
  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox]);

  const current = BOOK_SPREADS[pageIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Top Bar: Current Blueprint Title + Page Counter + Zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5A3A22] dark:text-[#F2E0C7]/80">
            Spread {pageIndex + 1} of {BOOK_SPREADS.length} · Drag or click edges
            to flip
          </p>
          <h3 className="font-sans text-[16px] font-semibold text-[var(--fg)]">
            {current.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setLightbox({ src: current.src, title: current.title })}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#5A3A22]/25 bg-white/80 px-3 py-1.5 font-mono text-[10.5px] font-semibold text-[#5A3A22] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/15 dark:bg-white/10 dark:text-[#F2E0C7] dark:hover:bg-white/20"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          Zoom Spread
        </button>
      </div>

      {/* 3D Stacked Notebook Viewport */}
      <div
        className="relative mx-auto w-full max-w-[1120px] select-none"
        style={{ perspective: 1800 }}
      >
        {/* Realistic stacked paper thickness edges underneath */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 -bottom-2.5 h-full rounded-[14px] border border-black/10 bg-[#EDEAE4] shadow-[0_18px_36px_rgba(0,0,0,0.16)] dark:border-white/10 dark:bg-[#23211E]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1.5 -bottom-1.5 h-full rounded-[14px] border border-black/10 bg-[#F5F3EF] shadow-md dark:border-white/10 dark:bg-[#2C2926]"
        />

        {/* Flipping Page Stage */}
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[14px] border border-black/15 bg-white shadow-[0_22px_48px_rgba(0,0,0,0.22)] dark:border-white/15">
          <AnimatePresence custom={direction} initial={false} mode="popLayout">
            <motion.div
              key={current.id}
              custom={direction}
              variants={shouldReduceMotion ? REDUCED_VARIANTS : FLIP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: shouldReduceMotion ? 0.15 : 0.62,
                ease: [0.22, 1, 0.36, 1],
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70 || info.velocity.x < -400) flipNext();
                else if (info.offset.x > 70 || info.velocity.x > 400) flipPrev();
              }}
              style={{
                transformOrigin: direction > 0 ? "left center" : "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                willChange: "transform, opacity",
              }}
              className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <Image
                src={current.src}
                alt={current.title}
                fill
                priority
                sizes="(max-width: 1120px) 100vw, 1120px"
                draggable={false}
                className="pointer-events-none select-none object-cover"
              />
              {/* Subtle Center Spine Shadow for Real Book Depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/15 to-transparent"
              />
            </motion.div>
          </AnimatePresence>

          {/* Invisible Left / Right Click Zones for Manual Flipping */}
          <button
            type="button"
            aria-label="Flip to previous spread"
            disabled={pageIndex === 0}
            onClick={flipPrev}
            className="absolute inset-y-0 left-0 z-20 w-[18%] cursor-w-resize disabled:cursor-default"
          />
          <button
            type="button"
            aria-label="Flip to next spread"
            disabled={pageIndex === BOOK_SPREADS.length - 1}
            onClick={flipNext}
            className="absolute inset-y-0 right-0 z-20 w-[18%] cursor-e-resize disabled:cursor-default"
          />

          {/* Floating Prev / Next Flip Buttons */}
          <button
            type="button"
            aria-label="Previous spread"
            disabled={pageIndex === 0}
            onClick={flipPrev}
            className="absolute left-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#1A1918] shadow-lg backdrop-blur-sm transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next spread"
            disabled={pageIndex === BOOK_SPREADS.length - 1}
            onClick={flipNext}
            className="absolute right-3 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#1A1918] shadow-lg backdrop-blur-sm transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Bottom Interactive Page Index Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        {BOOK_SPREADS.map((spread, idx) => (
          <button
            key={spread.id}
            type="button"
            aria-label={`Jump to spread ${idx + 1}: ${spread.title}`}
            aria-current={idx === pageIndex ? "true" : undefined}
            onClick={() => {
              setDirection(idx >= pageIndex ? 1 : -1);
              setPageIndex(idx);
            }}
            className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              idx === pageIndex
                ? "bg-[#5A3A22] text-[#F2E0C7] shadow-sm dark:bg-[#F2E0C7] dark:text-[#1A1918]"
                : "border border-[#5A3A22]/20 bg-white/70 text-[#5A3A22] hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-[#DFD7CE]"
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {/* Full-Screen Zoom Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="technical-flipbook-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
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
              className="relative max-h-[92dvh] w-full max-w-[1200px] overflow-auto rounded-[16px] bg-white p-2 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close zoom"
                onClick={() => setLightbox(null)}
                className="sticky right-2 top-2 z-10 float-right flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" />
              </button>
              <Image
                src={lightbox.src}
                alt={lightbox.title}
                width={1536}
                height={1024}
                className="h-auto w-full rounded-[10px]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
