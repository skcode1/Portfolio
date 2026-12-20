"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Instagram,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
  Youtube,
} from "lucide-react";

interface TrackItem {
  id: string;
  title: string;
  subtitle: string;
  type: "youtube" | "link";
  durationSec: number;
  disc: string;
  url?: string;
}

const SOCIALS = [
  {
    id: "github",
    label: "GitHub",
    handle: "skcode1",
    href: "https://github.com/skcode1",
    badge: "gh",
    badgeClass: "bg-[#1A1918] text-white",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "karsoumik",
    href: "https://www.linkedin.com/in/karsoumik/",
    badge: "in",
    badgeClass: "bg-[#0A66C2] text-white",
  },
  {
    id: "x",
    label: "X.com",
    handle: "@ksoumik029",
    href: "https://x.com/ksoumik029",
    badge: "𝕏",
    badgeClass: "border border-[#1A1918]/30 bg-white/80 text-[#1A1918]",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@shyonkar34",
    href: "https://www.instagram.com/shyonkar34/",
    badge: "IG",
    badgeClass:
      "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white",
  },
  {
    id: "behance",
    label: "Behance",
    handle: "mshrking",
    href: "https://www.behance.net/mshrking",
    badge: "Bē",
    badgeClass: "bg-[#1769FF] text-white",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "Soumik_kar",
    href: "https://leetcode.com/u/Soumik_kar/",
    badge: "LC",
    badgeClass: "bg-[#FFA116] text-[#1A1918]",
  },
  {
    id: "gfg",
    label: "GeeksforGeeks",
    handle: "soumikkar",
    href: "https://www.geeksforgeeks.org/profile/soumikkar",
    badge: "GFG",
    badgeClass: "bg-[#2F8D46] text-white",
  },
  {
    id: "codechef",
    label: "CodeChef",
    handle: "soumik_kar",
    href: "https://www.codechef.com/users/soumik_kar",
    badge: "CC",
    badgeClass: "bg-[#5B4638] text-white",
  },
] as const;

const TRACKS: TrackItem[] = [
  {
    id: "dastan",
    title: "Dastan",
    subtitle: "SOUMIK",
    type: "youtube",
    durationSec: 180,
    disc: "/images/Neon Night Motion Disc 1.png",
    url: "https://youtu.be/4K6n5nHNHh0?si=5YBW0h6jpkK8hDAv",
  },
  {
    id: "khat",
    title: "Khat",
    subtitle: "SOUMIK",
    type: "youtube",
    durationSec: 195,
    disc: "/images/Nautical Journey CD Artwork 1.png",
    url: "https://youtu.be/wifuE4pd2-Q?si=1imolf37vKX6O7-f",
  },
  {
    id: "vastos",
    title: "Vastos",
    subtitle: "INSTAGRAM CAROUSEL",
    type: "link",
    durationSec: 150,
    disc: "/images/VASTOS Technology Disc Design 1.png",
  },
  {
    id: "infiltrix",
    title: "Infiltrix",
    subtitle: "DESIGN BASE",
    type: "link",
    durationSec: 165,
    disc: "/images/Infiltrix Cybersecurity Disc 1.png",
  },
  {
    id: "figma",
    title: "Figma",
    subtitle: "SOUMIK",
    type: "link",
    durationSec: 210,
    disc: "/images/Iridescent Figma-Inspired Design CD 1.png",
  },
];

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

const INFILTRIX_OVERVIEW_SRC = "/images/Group 3016501.png";
const VASTOS_SHOWCASE_SRC = "/images/Group 3016500.png";

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m} : ${s}`;
}

export function AboutMediaWidget() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [volume, setVolume] = useState(25);
  const [chennaiTime, setChennaiTime] = useState("-- : -- : --");
  const [activeShowcase, setActiveShowcase] = useState<
    "vastos" | "infiltrix" | null
  >(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [infiltrixView, setInfiltrixView] = useState<"carousel" | "overview">(
    "carousel"
  );

  const active = TRACKS[activeIndex];

  const goToSlide = (nextIdx: number, direction: 1 | -1) => {
    setSlideDirection(direction);
    setSlideIndex(
      (nextIdx + INFILTRIX_SLIDES.length) % INFILTRIX_SLIDES.length
    );
  };

  const openShowcase = (id: "vastos" | "infiltrix") => {
    if (id === "infiltrix") {
      setSlideIndex(0);
      setSlideDirection(1);
      setInfiltrixView("carousel");
    }
    setActiveShowcase(id);
  };

  useEffect(() => {
    const tick = () => {
      const raw = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setChennaiTime(raw.replaceAll(":", " : "));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= active.durationSec) {
          setActiveIndex((i) => (i + 1) % TRACKS.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isPlaying, active.durationSec]);

  useEffect(() => {
    if (!activeShowcase) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveShowcase(null);
      } else if (
        activeShowcase === "infiltrix" &&
        infiltrixView === "carousel"
      ) {
        if (e.key === "ArrowRight") {
          setSlideDirection(1);
          setSlideIndex((i) => (i + 1) % INFILTRIX_SLIDES.length);
        } else if (e.key === "ArrowLeft") {
          setSlideDirection(-1);
          setSlideIndex(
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
  }, [activeShowcase, infiltrixView]);

  const selectTrack = (index: number, openPreview = true) => {
    setActiveIndex(index);
    setElapsed(0);
    setIsPlaying(true);

    if (!openPreview) return;
    const chosen = TRACKS[index];
    if (chosen.id === "vastos") {
      openShowcase("vastos");
    } else if (chosen.id === "infiltrix") {
      openShowcase("infiltrix");
    } else {
      setActiveShowcase(null);
    }
  };

  const progressPct = Math.min(100, (elapsed / active.durationSec) * 100);
  const spinning = isPlaying && !shouldReduceMotion;

  return (
    <div className="relative flex h-full w-full flex-col justify-between gap-2 bg-transparent">
      {/* Unified Zero-Gap Container sitting directly on the page background */}
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-[20px] border border-black/10 bg-transparent shadow-[0_12px_30px_rgba(0,0,0,0.10)] dark:border-white/20 dark:shadow-[0_16px_38px_rgba(0,0,0,0.65)] dark:ring-1 dark:ring-white/10">
        {/* TIER 1: Top Frosted Glass Panel */}
        <div className="bg-[#E6DED3]/65 p-2 backdrop-blur-md dark:bg-[#1E1C1A]/85">
          <div className="grid grid-cols-12 items-stretch gap-2">
            {/* LEFT COLUMN (col-span-5): Turntable + Sticky-Note Glossy Glass Socials Board */}
            <div className="col-span-5 flex h-full flex-col gap-2">
              {/* Turntable + Full-Size Revolving CD */}
              <div className="relative aspect-[172/156] w-full overflow-hidden rounded-[12px] border border-white/50 bg-[#F4F1EC] shadow-inner dark:border-white/15">
                <Image
                  src="/images/Minimalist White Turntable with Vinyl Record 1.png"
                  alt="Minimalist white turntable"
                  fill
                  unoptimized
                  className="object-cover"
                />
                {/* Centered over measured black vinyl platter (cx=81.0, cy=76.5, diam=117–118 in 172×156) */}
                <div className="pointer-events-none absolute left-[12.8%] top-[11%] flex h-[76.3%] w-[69.2%] items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        rotate: spinning ? 360 : 0,
                      }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{
                        opacity: { duration: 0.25 },
                        scale: { duration: 0.25 },
                        rotate: spinning
                          ? { repeat: Infinity, duration: 8, ease: "linear" }
                          : { duration: 0.3 },
                      }}
                      className="relative aspect-square w-full overflow-hidden rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                    >
                      <Image
                        src={active.disc}
                        alt={`${active.title} disc artwork`}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                      <span className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-[#ECEBE6]" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Sticky-Note Glossy Glass Socials Board — stretches flush down to the brown play bar */}
              <div
                aria-label="Social and coding profiles"
                className="relative flex min-h-[128px] max-h-[146px] flex-1 -rotate-[0.6deg] flex-col rounded-[12px] border border-white/55 bg-gradient-to-br from-[#FFF9EE]/60 via-white/35 to-[#F1E6D6]/30 p-1.5 pt-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_6px_16px_rgba(0,0,0,0.12)] backdrop-blur-md transition-transform duration-200 hover:rotate-0 dark:border-white/25 dark:from-[#2B2621]/75 dark:via-[#211E1B]/55 dark:to-[#181614]/50 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_8px_20px_rgba(0,0,0,0.45)]"
              >
                {/* Translucent masking-tape / pin strip at top center */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1.5 left-1/2 h-3 w-12 -translate-x-1/2 rotate-[1deg] rounded-[2px] border border-white/40 bg-[#E8D9C5]/75 shadow-sm backdrop-blur-sm dark:border-white/15 dark:bg-[#B89F84]/45"
                />

                {/* Scrollable 8-Profile List */}
                <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto pr-0.5 [scrollbar-color:rgba(90,58,34,0.4)_transparent] [scrollbar-width:thin] dark:[scrollbar-color:rgba(223,215,206,0.35)_transparent]">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-[38px] w-full shrink-0 items-center gap-2 rounded-[9px] border border-white/60 bg-gradient-to-br from-white/50 via-white/25 to-white/[0.12] px-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_2px_8px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all hover:from-white/65 hover:to-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/20 dark:from-white/15 dark:via-white/[0.08] dark:to-white/5 dark:hover:from-white/25"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full shadow-sm ${social.badgeClass}`}
                      >
                        {social.id === "github" ? (
                          <Github aria-hidden="true" className="h-3.5 w-3.5" />
                        ) : social.id === "instagram" ? (
                          <Instagram
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        ) : (
                          <span className="text-[9px] font-extrabold leading-none">
                            {social.badge}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0 leading-none">
                        <p className="truncate font-sans text-[11.5px] font-bold text-[#5A3A22] dark:text-[#F2E0C7]">
                          {social.label}
                        </p>
                        <p className="mt-0.5 truncate font-sans text-[8px] font-medium tracking-wide text-[#5A3A22]/75 dark:text-[#DFD7CE]/75">
                          {social.handle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (col-span-7): Transparent Glossy Glass Playlist Grid + Amatic SC Clock */}
            <div className="col-span-7 flex flex-col justify-between gap-1.5">
              <div className="flex flex-1 flex-col gap-1 rounded-[14px] border border-white/45 bg-gradient-to-br from-white/25 via-white/[0.12] to-white/5 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55),0_4px_14px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-white/15 dark:from-white/10 dark:via-white/5 dark:to-transparent">
                {TRACKS.map((track, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <div
                      key={track.id}
                      className={`group flex h-[38px] w-full items-center justify-between gap-2 rounded-[10px] border px-2 backdrop-blur-md transition-all ${
                        isSelected
                          ? "border-white/75 bg-gradient-to-r from-white/55 via-white/35 to-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_3px_10px_rgba(0,0,0,0.12)] dark:border-white/30 dark:from-white/20 dark:via-white/10 dark:to-white/5"
                          : "border-white/40 bg-gradient-to-r from-white/30 via-white/15 to-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] hover:border-white/60 hover:from-white/45 dark:border-white/10 dark:from-white/10 dark:via-white/5 dark:to-transparent dark:hover:border-white/25 dark:hover:from-white/15"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => selectTrack(idx)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[6px]"
                      >
                        <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-white/60 shadow-sm">
                          <Image
                            src={track.disc}
                            alt={track.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 leading-none">
                          <p className="truncate font-sans text-[12px] font-bold text-[#5A3A22] dark:text-[#F2E0C7]">
                            {track.title}
                          </p>
                          <p className="mt-0.5 truncate font-sans text-[8.5px] font-medium uppercase tracking-wide text-[#5A3A22]/75 dark:text-[#DFD7CE]/75">
                            {track.subtitle}
                          </p>
                        </div>
                      </button>

                      {track.type === "youtube" && track.url ? (
                        <a
                          href={track.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${track.title} on YouTube`}
                          className="inline-flex shrink-0 items-center justify-center rounded-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <Youtube
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 fill-red-600 text-white"
                          />
                        </a>
                      ) : track.id === "vastos" || track.id === "infiltrix" ? (
                        <button
                          type="button"
                          onClick={() => selectTrack(idx)}
                          aria-label={`Open ${track.title} preview showcase`}
                          className="inline-flex shrink-0 items-center justify-center rounded-sm transition-transform hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <ArrowRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-[#1A1918]/80 dark:text-[#DFD7CE]/80"
                          />
                        </button>
                      ) : (
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#1A1918]/80 transition-transform group-hover:translate-x-0.5 dark:text-[#DFD7CE]/80"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Borderless Amatic SC Live Time + Location */}
              <div
                aria-label="Current time in Chennai, India (IST)"
                className="flex items-baseline justify-center gap-2 font-amatic text-[22px] font-bold leading-none tracking-[0.06em] text-[#1A1918] tabular-nums dark:text-[#F6F6F4]"
              >
                <span suppressHydrationWarning>{chennaiTime}</span>
                <span>CHENNAI</span>
              </div>
            </div>
          </div>
        </div>

        {/* TIER 2: Soft Brown Glass Play Bar — Flush Directly Under Top Panel (Zero Gap) */}
        <div className="flex flex-1 flex-col justify-between gap-2 border-t border-white/30 bg-[#B89F84]/85 p-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-white/35 shadow-sm">
                <Image
                  src={active.disc}
                  alt={active.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 leading-tight">
                {active.url ? (
                  <a
                    href={active.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate font-sans text-[19px] font-extrabold text-[#4A2E1B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818] rounded-sm"
                  >
                    {active.title}
                  </a>
                ) : active.id === "vastos" || active.id === "infiltrix" ? (
                  <button
                    type="button"
                    onClick={() => openShowcase(active.id as "vastos" | "infiltrix")}
                    className="block truncate text-left font-sans text-[19px] font-extrabold text-[#4A2E1B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818] rounded-sm"
                  >
                    {active.title}
                  </button>
                ) : (
                  <p className="truncate font-sans text-[19px] font-extrabold text-[#4A2E1B]">
                    {active.title}
                  </p>
                )}
                <p className="truncate font-sans text-[11px] font-bold uppercase tracking-wider text-white/90">
                  {active.subtitle}
                </p>
              </div>
            </div>
            {active.type === "youtube" && active.url ? (
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${active.title} on YouTube`}
                className="inline-flex items-center gap-1 rounded-sm pr-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818]"
              >
                <Youtube
                  aria-hidden="true"
                  className="h-4 w-4 fill-red-600 text-white"
                />
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#1A1918]"
                />
              </a>
            ) : active.id === "vastos" || active.id === "infiltrix" ? (
              <button
                type="button"
                onClick={() => openShowcase(active.id as "vastos" | "infiltrix")}
                aria-label={`Open ${active.title} showcase`}
                className="inline-flex items-center gap-1 rounded-sm pr-1 transition-transform hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818]"
              >
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#1A1918]"
                />
              </button>
            ) : (
              <div className="flex items-center gap-1 pr-1">
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#1A1918]"
                />
              </div>
            )}
          </div>

          {/* Interactive Scrubber + Amatic SC Timestamps */}
          <div className="flex flex-col gap-0.5">
            <div
              role="slider"
              tabIndex={0}
              aria-label="Playback position"
              aria-valuemin={0}
              aria-valuemax={active.durationSec}
              aria-valuenow={elapsed}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(
                  0,
                  Math.min(1, (e.clientX - rect.left) / rect.width)
                );
                setElapsed(Math.round(ratio * active.durationSec));
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  setElapsed((prev) => Math.min(active.durationSec, prev + 5));
                } else if (e.key === "ArrowLeft") {
                  setElapsed((prev) => Math.max(0, prev - 5));
                }
              }}
              className="relative flex h-3 w-full cursor-pointer items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <div className="h-[4px] w-full overflow-hidden rounded-full bg-[#5A3A22]/45">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span
                className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white shadow-sm"
                style={{ left: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-amatic text-[17px] font-bold leading-none text-[#2A1B10] tabular-nums">
              <span>{formatTime(elapsed)}</span>
              <span>{formatTime(active.durationSec)}</span>
            </div>
          </div>

          {/* Centered Transport Controls */}
          <div className="flex items-center justify-center gap-7">
            <button
              type="button"
              aria-label="Previous track"
              onClick={() =>
                selectTrack(
                  (activeIndex - 1 + TRACKS.length) % TRACKS.length,
                  false
                )
              }
              className="rounded-sm text-[#4A2E1B]/80 transition-transform hover:scale-110 hover:text-[#3A2212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A2212]"
            >
              <SkipBack className="h-5 w-5 fill-current" />
            </button>
            <button
              type="button"
              aria-label={isPlaying ? "Pause" : "Play"}
              onClick={() => setIsPlaying((p) => !p)}
              className="rounded-sm text-[#4A2E1B] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A2212]"
            >
              {isPlaying ? (
                <Pause className="h-6 w-6 fill-current" />
              ) : (
                <Play className="h-6 w-6 fill-current" />
              )}
            </button>
            <button
              type="button"
              aria-label="Next track"
              onClick={() =>
                selectTrack((activeIndex + 1) % TRACKS.length, false)
              }
              className="rounded-sm text-[#4A2E1B]/80 transition-transform hover:scale-110 hover:text-[#3A2212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A2212]"
            >
              <SkipForward className="h-5 w-5 fill-current" />
            </button>
          </div>
        </div>
      </div>

      {/* TIER 3: Standalone Volume Bar directly on page background */}
      <div className="relative z-10 flex items-center gap-2 px-1 pb-0.5 text-[#5A3A22]/85 dark:text-[#DFD7CE]/85">
        <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Volume"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={volume}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(
              0,
              Math.min(1, (e.clientX - rect.left) / rect.width)
            );
            setVolume(Math.round(ratio * 100));
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              setVolume((v) => Math.min(100, v + 5));
            } else if (e.key === "ArrowLeft") {
              setVolume((v) => Math.max(0, v - 5));
            }
          }}
          className="relative flex h-3 w-full cursor-pointer items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <div className="h-[4px] w-full overflow-hidden rounded-full bg-[#5A3A22]/35 dark:bg-white/25">
            <div
              className="h-full rounded-full bg-[#5A3A22] dark:bg-white"
              style={{ width: `${volume}%` }}
            />
          </div>
          <span
            className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#5A3A22] shadow-sm dark:bg-white"
            style={{ left: `${volume}%` }}
          />
        </div>
        <Volume2 aria-hidden="true" className="h-4 w-4 shrink-0" />
      </div>

      {/* Animated Showcase Overlay: Vastos Brand Board & Infiltrix 6-Slide Carousel / Overview */}
      <AnimatePresence>
        {activeShowcase && (
          <motion.div
            key="showcase-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="media-showcase-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
            onClick={() => setActiveShowcase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm lg:p-8"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 40, scale: 0.94 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 40, scale: 0.95 }
              }
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-[700px] flex-col gap-3 overflow-y-auto rounded-[22px] border border-white/30 bg-[#ECEBE6]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.38)] backdrop-blur-xl dark:border-white/15 dark:bg-[#141418]/95 sm:p-5"
            >
              {/* Top Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5A3A22] dark:text-[#C08B63]">
                    {activeShowcase === "vastos"
                      ? "Instagram Carousel · Brand Showcase"
                      : "Design Base · Interactive 6-Slide Carousel"}
                  </p>
                  <h3
                    id="media-showcase-title"
                    className="font-sans text-[18px] font-bold leading-snug text-[#1A1918] dark:text-[#F6F6F4]"
                  >
                    {activeShowcase === "vastos"
                      ? "Vastos — Brand & Posts"
                      : "Infiltrix — Launch Series"}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {activeShowcase === "infiltrix" && (
                    <div
                      role="tablist"
                      aria-label="Infiltrix view mode"
                      className="flex items-center rounded-full border border-[#5A3A22]/15 bg-white/70 p-0.5 dark:border-white/15 dark:bg-white/10"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={infiltrixView === "carousel"}
                        onClick={() => setInfiltrixView("carousel")}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          infiltrixView === "carousel"
                            ? "bg-[#5A3A22] text-[#F6F2EE] dark:bg-[#C08B63] dark:text-[#09090B]"
                            : "text-[#5A3A22]/80 hover:text-[#1A1918] dark:text-[#DFD7CE]/80 dark:hover:text-white"
                        }`}
                      >
                        Slides
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={infiltrixView === "overview"}
                        onClick={() => setInfiltrixView("overview")}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                          infiltrixView === "overview"
                            ? "bg-[#5A3A22] text-[#F6F2EE] dark:bg-[#C08B63] dark:text-[#09090B]"
                            : "text-[#5A3A22]/80 hover:text-[#1A1918] dark:text-[#DFD7CE]/80 dark:hover:text-white"
                        }`}
                      >
                        Overview
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    aria-label="Close showcase"
                    onClick={() => setActiveShowcase(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-[#1A1918] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* VASTOS: Animated Brand Board Showcase */}
              {activeShowcase === "vastos" && (
                <motion.div
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.3 }}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-inner dark:border-white/10 dark:bg-[#0D0D10]"
                >
                  <Image
                    src={VASTOS_SHOWCASE_SRC}
                    alt="Vastos Brand Board and Instagram Carousels"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 660px"
                    className="object-contain p-1"
                  />
                </motion.div>
              )}

              {/* INFILTRIX: Functional Swipeable 6-Slide Carousel OR Overview Grid */}
              {activeShowcase === "infiltrix" && (
                <div className="flex flex-col gap-3">
                  <AnimatePresence mode="wait">
                    {infiltrixView === "overview" ? (
                      <motion.div
                        key="infiltrix-overview"
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -10 }
                        }
                        transition={{ duration: shouldReduceMotion ? 0.1 : 0.25 }}
                        className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-inner dark:border-white/10 dark:bg-[#0D0D10]"
                      >
                        <Image
                          src={INFILTRIX_OVERVIEW_SRC}
                          alt="Infiltrix Launch Series overview grid"
                          fill
                          priority
                          sizes="(max-width: 768px) 92vw, 660px"
                          className="object-contain p-1"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="infiltrix-carousel"
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -10 }
                        }
                        transition={{ duration: shouldReduceMotion ? 0.1 : 0.25 }}
                        className="flex flex-col gap-3"
                      >
                        {/* Swipeable Carousel Viewport */}
                        <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-[16px] border border-black/10 bg-white shadow-lg dark:border-white/15 dark:bg-[#0D0D10]">
                          <AnimatePresence mode="wait" custom={slideDirection}>
                            <motion.div
                              key={slideIndex}
                              custom={slideDirection}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, x: slideDirection * 56 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, x: slideDirection * -56 }
                              }
                              transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 28,
                              }}
                              drag="x"
                              dragConstraints={{ left: 0, right: 0 }}
                              dragElastic={0.25}
                              onDragEnd={(_, info) => {
                                if (
                                  info.offset.x < -60 ||
                                  info.velocity.x < -400
                                ) {
                                  goToSlide(slideIndex + 1, 1);
                                } else if (
                                  info.offset.x > 60 ||
                                  info.velocity.x > 400
                                ) {
                                  goToSlide(slideIndex - 1, -1);
                                }
                              }}
                              className="relative h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing will-change-transform transform-gpu"
                            >
                              <Image
                                src={INFILTRIX_SLIDES[slideIndex].src}
                                alt={`Infiltrix carousel slide ${slideIndex + 1} of ${INFILTRIX_SLIDES.length} — ${INFILTRIX_SLIDES[slideIndex].title}`}
                                fill
                                priority
                                sizes="(max-width: 768px) 88vw, 380px"
                                className="pointer-events-none select-none object-contain"
                                draggable={false}
                              />
                            </motion.div>
                          </AnimatePresence>

                          {/* Left / Right Swipe Buttons */}
                          <button
                            type="button"
                            aria-label="Previous slide"
                            onClick={() => goToSlide(slideIndex - 1, -1)}
                            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#1A1918] shadow-md backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next slide"
                            onClick={() => goToSlide(slideIndex + 1, 1)}
                            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/85 text-[#1A1918] shadow-md backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>

                          {/* Slide Counter Pill */}
                          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white tabular-nums">
                            {slideIndex + 1} / {INFILTRIX_SLIDES.length}
                          </span>
                        </div>

                        {/* Caption + Dot Indicators + Swipe Hint */}
                        <div className="flex flex-col items-center gap-2">
                          <p className="text-center font-sans text-xs font-medium text-[#1A1918]/85 dark:text-[#F6F6F4]/85">
                            {INFILTRIX_SLIDES[slideIndex].title}
                          </p>
                          <div className="flex items-center justify-center gap-2">
                            {INFILTRIX_SLIDES.map((slide, idx) => (
                              <button
                                key={slide.src}
                                type="button"
                                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                                onClick={() =>
                                  goToSlide(idx, idx >= slideIndex ? 1 : -1)
                                }
                                className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                                  idx === slideIndex
                                    ? "w-6 bg-[#5A3A22] dark:bg-[#C08B63]"
                                    : "w-2 bg-[#5A3A22]/30 hover:bg-[#5A3A22]/60 dark:bg-white/25 dark:hover:bg-white/45"
                                }`}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => goToSlide(slideIndex + 1, 1)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#5A3A22]/15 bg-white/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#5A3A22] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/15 dark:bg-white/10 dark:text-[#F2E0C7] dark:hover:bg-white/20"
                          >
                            Swipe / Next
                            <ChevronRight className="h-3 w-3" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
