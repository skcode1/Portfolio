"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

const TECHNICAL_SHEETS = [
  {
    id: "gig-worker-insurance",
    index: "01",
    title: "Weekly Income Insurance — Gig Worker Pricing Model",
    src: "/images/Notebook Blueprints for Gig Worker Insurance.png",
  },
  {
    id: "voxpay",
    index: "02",
    title: "VoxPay — Voice-Powered Payments Assistant",
    src: "/images/VoxPay Voice-Powered Finance Blueprint.png",
  },
  {
    id: "clarify-ai-mcp",
    index: "03",
    title: "Clarify-AI-MCP — Zero-Config Image Upscaler & MCP",
    src: "/images/Clarify-AI-MCP Notebook Cheat Sheet.png",
  },
  {
    id: "clarify-ai",
    index: "04",
    title: "Clarify-AI — Image Enhancement & Super Resolution",
    src: "/images/Clarify-AI Notebook Product Brief.png",
  },
  {
    id: "virex-logi",
    index: "05",
    title: "Virex Logi — Logistics Management System",
    src: "/images/Virex Logi Technical Notebook Overview.png",
  },
  {
    id: "maritime-oil-spill",
    index: "06",
    title: "Maritime Oil Spill Detection & AIS Attribution Pipeline",
    src: "/images/Maritime Oil Spill Detection Blueprint.png",
  },
] as const;

export function TechnicalFlipbook() {
  const shouldReduceMotion = useReducedMotion();
  const [sheetIndex, setSheetIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [zoomLevel, setZoomLevel] = useState<1 | 1.5 | 2>(1);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null
  );

  const openLightbox = (src: string, title: string) => {
    setZoomLevel(1);
    setLightbox({ src, title });
  };

  const prevSheet = () => {
    setDirection(-1);
    setSheetIndex(
      (i) => (i - 1 + TECHNICAL_SHEETS.length) % TECHNICAL_SHEETS.length
    );
  };

  const nextSheet = () => {
    setDirection(1);
    setSheetIndex((i) => (i + 1) % TECHNICAL_SHEETS.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === "Escape") setLightbox(null);
        return;
      }
      if (e.key === "ArrowRight") {
        setDirection(1);
        setSheetIndex((i) => (i + 1) % TECHNICAL_SHEETS.length);
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setSheetIndex(
          (i) => (i - 1 + TECHNICAL_SHEETS.length) % TECHNICAL_SHEETS.length
        );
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

  const activeSheet = TECHNICAL_SHEETS[sheetIndex];

  return (
    <div className="flex flex-col gap-5 bg-transparent">
      {/* Clean Minimal Header Row directly on background */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5A3A22] dark:text-[#C89B74]">
          {activeSheet.index} /{" "}
          {String(TECHNICAL_SHEETS.length).padStart(2, "0")} ·{" "}
          {activeSheet.title}
        </p>

        {/* Minimal < / > + Zoom controls directly on background */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openLightbox(activeSheet.src, activeSheet.title)}
            aria-label="Zoom technical sheet"
            className="p-1 text-[var(--fg)]/70 transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={prevSheet}
            aria-label="Previous technical sheet"
            className="p-1 text-[var(--fg)]/70 transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={nextSheet}
            aria-label="Next technical sheet"
            className="p-1 text-[var(--fg)]/70 transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Direct-on-background asset display (no extra card, no spiral spine, no border/shadow) */}
      <div className="relative w-full overflow-hidden border-0 bg-transparent p-0 shadow-none">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeSheet.id}
            custom={direction}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 18 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -18 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={() => openLightbox(activeSheet.src, activeSheet.title)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(activeSheet.src, activeSheet.title);
              }
            }}
            aria-label={`Expand ${activeSheet.title}`}
            className="relative aspect-[3/2] w-full cursor-zoom-in bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Image
              src={activeSheet.src}
              alt={activeSheet.title}
              fill
              priority
              quality={100}
              unoptimized
              sizes="(max-width: 1440px) 92vw, 1248px"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-Screen Zoom Lightbox with 1x / 1.5x / 2x Controls */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="technical-sheet-lightbox"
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
              className="relative max-h-[92dvh] w-full max-w-[1320px] overflow-auto rounded-[16px] bg-white p-2 shadow-2xl"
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
                className="mt-1 origin-top-left transition-[width] duration-200"
                style={{ width: `${zoomLevel * 100}%` }}
              >
                <Image
                  src={lightbox.src}
                  alt={lightbox.title}
                  width={2400}
                  height={1600}
                  quality={100}
                  unoptimized
                  className="h-auto w-full rounded-[10px]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
