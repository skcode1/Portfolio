"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { TechnicalFlipbook } from "@/components/TechnicalFlipbook";

export const CREATIVE_POSTERS = [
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
    src: "/images/Instagram story - 34.png",
    title: "Instagram Story Poster 34",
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

const INFILTRIX_SLIDES = [
  {
    src: "/images/Instagram post - 164.jpg",
    title: "Your Security Should Remember",
  },
  {
    src: "/images/Instagram post - 165.png",
    title: "Threats Don't Stop",
  },
  {
    src: "/images/Instagram post - 166.png",
    title: "Detection Isn't Enough",
  },
  {
    src: "/images/Instagram post - 167.png",
    title: "Meet Infiltrix",
  },
  {
    src: "/images/Instagram post - 168.png",
    title: "Detect. Understand. Respond. Remember.",
  },
  {
    src: "/images/Instagram post - 169.png",
    title: "The Security That Detects & Explains",
  },
] as const;

const INFILTRIX_SLOT2_SLIDES = [
  "/images/Instagram post - 171.png",
  "/images/Instagram post - 173.png",
  "/images/Instagram post - 174.png",
] as const;

export function AboutCreativeTechnical() {
  const shouldReduceMotion = useReducedMotion();
  const [posterIndex, setPosterIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPosterPaused, setIsPosterPaused] = useState(false);
  const [slot1Index, setSlot1Index] = useState(0);
  const [slot2Index, setSlot2Index] = useState(0);
  const [isInfiltrixCardPaused, setIsInfiltrixCardPaused] = useState(false);
  const [infiltrixSlide, setInfiltrixSlide] = useState(0);
  const [infiltrixSlot2Slide, setInfiltrixSlot2Slide] = useState(0);
  const [isInfiltrixPaused, setIsInfiltrixPaused] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  );

  useEffect(() => {
    if (isInfiltrixCardPaused || lightbox) return;
    const timer = setInterval(() => {
      setSlot1Index((prev) => (prev + 1) % INFILTRIX_SLIDES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [isInfiltrixCardPaused, lightbox]);

  useEffect(() => {
    if (isInfiltrixCardPaused || lightbox) return;
    const timer = setInterval(() => {
      setSlot2Index((prev) => (prev + 1) % INFILTRIX_SLOT2_SLIDES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isInfiltrixCardPaused, lightbox]);

  const openInfiltrixLightbox = () => {
    setInfiltrixSlide(0);
    setInfiltrixSlot2Slide(0);
    setIsInfiltrixPaused(false);
    setLightbox({
      src: INFILTRIX_GRID_SRC,
      alt: "Infiltrix design grid — 6 launch posters",
    });
  };

  useEffect(() => {
    if (lightbox?.src !== INFILTRIX_GRID_SRC || isInfiltrixPaused) return;
    const timer = setInterval(() => {
      setInfiltrixSlide((prev) => (prev + 1) % INFILTRIX_SLIDES.length);
      setInfiltrixSlot2Slide(
        (prev) => (prev + 1) % INFILTRIX_SLOT2_SLIDES.length
      );
    }, 1800);
    return () => clearInterval(timer);
  }, [lightbox, isInfiltrixPaused]);

  useEffect(() => {
    if (isPosterPaused || lightbox) return;
    const timer = setInterval(() => {
      setDirection(1);
      setPosterIndex((prev) => (prev + 1) % CREATIVE_POSTERS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPosterPaused, lightbox]);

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
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (lightbox.src === INFILTRIX_GRID_SRC) {
        if (e.key === "ArrowRight") {
          setInfiltrixSlide((i) => (i + 1) % INFILTRIX_SLIDES.length);
        } else if (e.key === "ArrowLeft") {
          setInfiltrixSlide(
            (i) => (i - 1 + INFILTRIX_SLIDES.length) % INFILTRIX_SLIDES.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox]);

  return (
    <div className="mx-auto flex max-w-[1440px] flex-col gap-20 px-[5%] pb-8 pt-6 sm:px-10 lg:px-[72px] xl:px-[96px]">
      {/* 1. TECHNICAL. SECTION (FIRST) */}
      <section aria-labelledby="technical-heading" className="flex flex-col gap-6">
        <h2
          id="technical-heading"
          className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[var(--fg)]"
        >
          Tech<span className="text-[var(--accent)]">nical.</span>
        </h2>
        <TechnicalFlipbook />
      </section>

      {/* 2. CREATIVE. SECTION (SECOND) */}
      <section aria-labelledby="creative-heading" className="flex flex-col gap-6">
        <h2
          id="creative-heading"
          className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[var(--fg)]"
        >
          Crea<span className="text-[var(--accent)]">tive.</span>
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {/* Slot 1: Infiltrix Grid with Live Dual Auto-Carousel Over Top-Left & Top-Middle Slots */}
          <button
            type="button"
            onClick={openInfiltrixLightbox}
            onMouseEnter={() => setIsInfiltrixCardPaused(true)}
            onMouseLeave={() => setIsInfiltrixCardPaused(false)}
            aria-label="Expand Infiltrix design grid"
            className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[12px] border border-black/10 bg-[#929598] shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] dark:border-white/15"
          >
            {/* Locked to Group 3016501.png native aspect (3802×3495) so both overlays stay pixel-aligned */}
            <div className="relative aspect-[3802/3495] w-full transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src={INFILTRIX_GRID_SRC}
                alt="Infiltrix design showcase"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain"
              />

              {/* Slot 1 — Top-Left Poster Auto-Carousel (1800ms) */}
              <div className="pointer-events-none absolute left-[4%] top-[13.93%] h-[38.63%] w-[28.41%] overflow-hidden rounded-[3px] bg-black">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={slot1Index}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.03 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.99 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.15 : 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={INFILTRIX_SLIDES[slot1Index].src}
                      alt={`Infiltrix slot 1 slide ${slot1Index + 1}`}
                      fill
                      unoptimized
                      sizes="180px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slot 2 — Top-Middle Poster Auto-Carousel (2200ms) */}
              <div className="pointer-events-none absolute left-[36.01%] top-[14.13%] h-[38.63%] w-[28.41%] overflow-hidden rounded-[3px] bg-black">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={slot2Index}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.03 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.99 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.15 : 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={INFILTRIX_SLOT2_SLIDES[slot2Index]}
                      alt={`Infiltrix slot 2 slide ${slot2Index + 1}`}
                      fill
                      unoptimized
                      sizes="180px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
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

          {/* Slot 3: Auto-Cycling 10-Poster Carousel (Edge-to-Edge Blurred Backdrop + Crisp Uncropped Poster) */}
          <div
            id="creative-posters-carousel"
            onMouseEnter={() => setIsPosterPaused(true)}
            onMouseLeave={() => setIsPosterPaused(false)}
            className="relative aspect-square w-full scroll-mt-24 overflow-hidden rounded-[12px] border border-black/10 bg-[#1A1918]/10 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300 dark:border-white/15 dark:bg-black/30"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={posterIndex}
                custom={direction}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 24 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -24 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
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
                {/* Blurred matching backdrop so the card fills edge-to-edge with zero empty margins */}
                <Image
                  src={CREATIVE_POSTERS[posterIndex].src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  draggable={false}
                  className="pointer-events-none scale-110 select-none object-cover opacity-85 blur-2xl"
                />
                {/* Crisp uncropped foreground poster (keeps 9:16 story headlines & logos intact) */}
                <Image
                  src={CREATIVE_POSTERS[posterIndex].src}
                  alt={CREATIVE_POSTERS[posterIndex].title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 33vw"
                  draggable={false}
                  className="pointer-events-none relative z-[1] select-none object-contain object-center drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Minimal Previous Button (no heavy circle) */}
            <button
              type="button"
              aria-label="Previous poster"
              onClick={(e) => {
                e.stopPropagation();
                prevPoster();
              }}
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 p-1 text-white/80 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] transition-all hover:scale-110 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>
            {/* Minimal Next Button (no heavy circle) */}
            <button
              type="button"
              aria-label="Next poster"
              onClick={(e) => {
                e.stopPropagation();
                nextPoster();
              }}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 p-1 text-white/80 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] transition-all hover:scale-110 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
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
              {lightbox.src === INFILTRIX_GRID_SRC ? (
                <div className="relative aspect-[3802/3495] w-full overflow-hidden rounded-[10px] bg-[#929598]">
                  <Image
                    src={INFILTRIX_GRID_SRC}
                    alt="Infiltrix Overview Grid"
                    fill
                    priority
                    quality={100}
                    unoptimized
                    sizes="(max-width: 1040px) 95vw, 1024px"
                    className="object-contain"
                  />

                  {/* Auto-Cycling Crossfade Overlay — Top-Left Slot 1 (x=152, y=487, 1080×1350) */}
                  <div
                    onMouseEnter={() => setIsInfiltrixPaused(true)}
                    onMouseLeave={() => setIsInfiltrixPaused(false)}
                    className="absolute left-[4%] top-[13.93%] h-[38.63%] w-[28.41%] overflow-hidden rounded-[4px] bg-white shadow-md"
                  >
                    <AnimatePresence mode="sync">
                      <motion.div
                        key={infiltrixSlide}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 1.03 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.99 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0.15 : 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={INFILTRIX_SLIDES[infiltrixSlide].src}
                          alt={`Infiltrix slide ${infiltrixSlide + 1} of ${INFILTRIX_SLIDES.length} — ${INFILTRIX_SLIDES[infiltrixSlide].title}`}
                          fill
                          priority
                          quality={100}
                          unoptimized
                          sizes="(max-width: 1040px) 30vw, 290px"
                          draggable={false}
                          className="pointer-events-none select-none object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Auto-Cycling Crossfade Overlay — Top-Middle Slot 2 (x=1369, y=494, 1080×1350) */}
                  <div
                    onMouseEnter={() => setIsInfiltrixPaused(true)}
                    onMouseLeave={() => setIsInfiltrixPaused(false)}
                    className="absolute left-[36.01%] top-[14.13%] h-[38.63%] w-[28.41%] overflow-hidden rounded-[4px] bg-black shadow-md"
                  >
                    <AnimatePresence mode="sync">
                      <motion.div
                        key={infiltrixSlot2Slide}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 1.03 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.99 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0.15 : 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={INFILTRIX_SLOT2_SLIDES[infiltrixSlot2Slide]}
                          alt={`Infiltrix launch slide ${infiltrixSlot2Slide + 1}`}
                          fill
                          priority
                          quality={100}
                          unoptimized
                          sizes="(max-width: 1040px) 30vw, 290px"
                          draggable={false}
                          className="pointer-events-none select-none object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <Image
                  src={lightbox.src}
                  alt={lightbox.alt}
                  width={1536}
                  height={1536}
                  className="h-auto w-full rounded-[10px] object-contain"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
