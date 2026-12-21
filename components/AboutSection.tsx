"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AboutMediaWidget } from "@/components/AboutMediaWidget";
import { AboutFolders } from "@/components/AboutFolders";
import { CREATIVE_POSTERS } from "@/components/AboutCreativeTechnical";

export type ShowcaseId = "vastos" | "infiltrix" | "figma" | null;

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

const VASTOS_SHOWCASE_SRC = "/images/Group 3016500.png";
const INFILTRIX_OVERVIEW_SRC = "/images/Group 3016501.png";

export function AboutSection({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeShowcase, setActiveShowcase] = useState<ShowcaseId>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [infiltrixSlot2Slide, setInfiltrixSlot2Slide] = useState(0);
  const [isInfiltrixPaused, setIsInfiltrixPaused] = useState(false);
  const [figmaSlide, setFigmaSlide] = useState(0);
  const [figmaDir, setFigmaDir] = useState<1 | -1>(1);

  const goToFigmaSlide = (nextIdx: number, direction: 1 | -1) => {
    setFigmaDir(direction);
    setFigmaSlide(
      (nextIdx + CREATIVE_POSTERS.length) % CREATIVE_POSTERS.length,
    );
  };

  const handleSelectShowcase = (id: ShowcaseId) => {
    if (id === "infiltrix") {
      setSlideIndex(0);
      setInfiltrixSlot2Slide(0);
      setIsInfiltrixPaused(false);
    } else if (id === "figma") {
      setFigmaSlide(0);
      setFigmaDir(1);
    }
    setActiveShowcase(id);
  };

  useEffect(() => {
    if (activeShowcase !== "infiltrix" || isInfiltrixPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % INFILTRIX_SLIDES.length);
      setInfiltrixSlot2Slide(
        (prev) => (prev + 1) % INFILTRIX_SLOT2_SLIDES.length,
      );
    }, 1800);
    return () => clearInterval(timer);
  }, [activeShowcase, isInfiltrixPaused]);

  useEffect(() => {
    if (!activeShowcase) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveShowcase(null);
      } else if (activeShowcase === "infiltrix") {
        if (e.key === "ArrowRight") {
          setSlideIndex((i) => (i + 1) % INFILTRIX_SLIDES.length);
        } else if (e.key === "ArrowLeft") {
          setSlideIndex(
            (i) => (i - 1 + INFILTRIX_SLIDES.length) % INFILTRIX_SLIDES.length,
          );
        }
      } else if (activeShowcase === "figma") {
        if (e.key === "ArrowRight") {
          setFigmaDir(1);
          setFigmaSlide((i) => (i + 1) % CREATIVE_POSTERS.length);
        } else if (e.key === "ArrowLeft") {
          setFigmaDir(-1);
          setFigmaSlide(
            (i) => (i - 1 + CREATIVE_POSTERS.length) % CREATIVE_POSTERS.length,
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeShowcase]);

  return (
    <section
      id="about"
      aria-labelledby={showHeading ? "about-heading" : undefined}
      aria-label={showHeading ? undefined : "About Soumik Kar"}
      className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-[var(--line)] px-[5%] py-16 sm:px-10 sm:py-20 lg:px-[72px] xl:px-[96px]"
    >
      {showHeading && (
        <h2
          id="about-heading"
          className="mb-8 font-sans text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[var(--fg)]"
        >
          Ab
          <span className="text-[#5A3A22] dark:text-[#C89B74]">out.</span>
        </h2>
      )}

      {/* Top 2-Column Bento: Bio Asset (8 cols) | Music Player (4 cols) */}
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left Column: Bio Asset directly on background (no extra outer box/frame) */}
        <div className="relative lg:col-span-8">
          {/* Light Mode — keep existing Group 20.png unchanged */}
          <Image
            src="/images/Group 20.png"
            alt="Soumik Kar sketch portrait and bio — Chennai, Tamil Nadu, India"
            width={850}
            height={512}
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="block h-auto w-full rounded-[14px] object-contain dark:hidden"
          />

          {/* Dark Mode — Group 3016527.png with crisp white CHENNAI, TAMILNADU, INDIA */}
          <Image
            src="/images/Group 3016527.png"
            alt="Soumik Kar sketch portrait and bio — Chennai, Tamil Nadu, India"
            width={850}
            height={512}
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="hidden h-auto w-full rounded-[14px] object-contain dark:block"
          />

          {/* Clean Large Left-Side Pop-Out Over Bio Card (Right Music Player Stays 100% Untouched) */}
          <AnimatePresence>
            {activeShowcase && (
              <motion.div
                key={activeShowcase}
                role="region"
                aria-label={
                  activeShowcase === "vastos"
                    ? "Vastos Brand Board and Instagram Carousels"
                    : activeShowcase === "infiltrix"
                      ? "Infiltrix Overview Grid with interactive first-poster carousel"
                      : "Figma creative posters — interactive 9-poster carousel"
                }
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -28, scale: 0.96 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -24, scale: 0.96 }
                }
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                style={{ willChange: "transform, opacity" }}
                className="absolute inset-0 z-30 flex items-center justify-center rounded-[12px] shadow-[0_22px_54px_rgba(0,0,0,0.28)] transform-gpu"
              >
                {/* Minimal Floating Close Button */}
                <button
                  type="button"
                  aria-label="Close showcase"
                  onClick={() => setActiveShowcase(null)}
                  className="absolute right-3 top-3 z-40 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-110 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* VASTOS: Full Large Brand Board View */}
                {activeShowcase === "vastos" && (
                  <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-white">
                    <Image
                      src={VASTOS_SHOWCASE_SRC}
                      alt="Vastos Brand Board and Instagram Carousels"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-contain p-2"
                    />
                  </div>
                )}

                {/* INFILTRIX: Full Large Overview Grid + Carousel ONLY on Slot 1 (Top-Left) */}
                {activeShowcase === "infiltrix" && (
                  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[12px] bg-[#929598]">
                    {/* Locked to Group 3016501.png native aspect (3802×3495) so Slot 1 stays pixel-aligned at every viewport */}
                    <div className="relative aspect-[3802/3495] h-full max-w-full">
                      <Image
                        src={INFILTRIX_OVERVIEW_SRC}
                        alt="Infiltrix Overview Grid"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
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
                            key={slideIndex}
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
                              src={INFILTRIX_SLIDES[slideIndex].src}
                              alt={`Infiltrix poster ${slideIndex + 1} of ${INFILTRIX_SLIDES.length} — ${INFILTRIX_SLIDES[slideIndex].title}`}
                              fill
                              priority
                              quality={100}
                              unoptimized
                              sizes="(max-width: 1024px) 30vw, 18vw"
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
                              sizes="(max-width: 1024px) 30vw, 18vw"
                              draggable={false}
                              className="pointer-events-none select-none object-cover"
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                )}

                {/* FIGMA: Large Left-Side Pop-Out 9-Poster Interactive Carousel */}
                {activeShowcase === "figma" && (
                  <div className="relative h-full w-full overflow-hidden rounded-[12px] bg-[#18181C]">
                    <AnimatePresence mode="wait" custom={figmaDir}>
                      <motion.div
                        key={figmaSlide}
                        custom={figmaDir}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: figmaDir * 40 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, x: figmaDir * -40 }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 28,
                        }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.22}
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -50 || info.velocity.x < -350) {
                            goToFigmaSlide(figmaSlide + 1, 1);
                          } else if (
                            info.offset.x > 50 ||
                            info.velocity.x > 350
                          ) {
                            goToFigmaSlide(figmaSlide - 1, -1);
                          }
                        }}
                        className="relative h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
                      >
                        {/* Blurred matching fill so zero empty bars appear */}
                        <Image
                          src={CREATIVE_POSTERS[figmaSlide].src}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          draggable={false}
                          className="pointer-events-none scale-110 select-none object-cover opacity-55 blur-2xl"
                        />
                        <Image
                          src={CREATIVE_POSTERS[figmaSlide].src}
                          alt={CREATIVE_POSTERS[figmaSlide].title}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          draggable={false}
                          className="pointer-events-none relative z-[1] select-none object-contain p-2"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Prev / Next Controls */}
                    <button
                      type="button"
                      aria-label="Previous Figma poster"
                      onClick={() => goToFigmaSlide(figmaSlide - 1, -1)}
                      className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next Figma poster"
                      onClick={() => goToFigmaSlide(figmaSlide + 1, 1)}
                      className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>

                    {/* Slide Counter */}
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums">
                      {figmaSlide + 1} / {CREATIVE_POSTERS.length}
                    </span>

                    {/* Dot Indicators */}
                    <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 backdrop-blur-sm">
                      {CREATIVE_POSTERS.map((poster, idx) => (
                        <button
                          key={poster.src}
                          type="button"
                          aria-label={`View poster ${idx + 1}: ${poster.title}`}
                          onClick={() =>
                            goToFigmaSlide(idx, idx >= figmaSlide ? 1 : -1)
                          }
                          className={`h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            idx === figmaSlide
                              ? "w-4 bg-white"
                              : "w-1.5 bg-white/50 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Music Player stays 100% visible & untouched */}
        <div className="lg:col-span-4">
          <AboutMediaWidget
            activeShowcase={activeShowcase}
            onSelectShowcase={handleSelectShowcase}
          />
        </div>
      </div>

      {/* Bottom 3-Column Notebook Folders */}
      <AboutFolders />
    </section>
  );
}
