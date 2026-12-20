"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  Youtube,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

interface TrackItem {
  id: string;
  title: string;
  subtitle: string;
  type: "youtube" | "link";
  durationSec: number;
  disc: string;
}

const GLASS_ITEM_CLASS =
  "rounded-[10px] border border-white/35 bg-white/25 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_12px_rgba(0,0,0,0.12)] transition-all hover:bg-white/[0.38] dark:border-white/20 dark:bg-white/10 dark:hover:bg-white/[0.18]";

const TRACKS: TrackItem[] = [
  {
    id: "dastan",
    title: "Dastan",
    subtitle: "SOUMIK",
    type: "youtube",
    durationSec: 180,
    disc: "/images/Neon Night Motion Disc 1.png",
  },
  {
    id: "khat",
    title: "Khat",
    subtitle: "SOUMIK",
    type: "youtube",
    durationSec: 195,
    disc: "/images/Nautical Journey CD Artwork 1.png",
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

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export function AboutMediaWidget() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [chennaiTime, setChennaiTime] = useState("--:--:--");

  const active = TRACKS[activeIndex];

  useEffect(() => {
    const tick = () => {
      const formatted = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setChennaiTime(formatted);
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

  const selectTrack = (index: number) => {
    setActiveIndex(index);
    setElapsed(0);
    setIsPlaying(true);
  };

  const progressPct = Math.min(100, (elapsed / active.durationSec) * 100);
  const spinning = isPlaying && !shouldReduceMotion;

  return (
    <div className="relative flex h-full flex-col gap-3 overflow-hidden rounded-[20px] border border-white/25 p-3 shadow-[0_12px_32px_rgba(0,0,0,0.16)]">
      {/* Blurred atmospheric background image (Rectangle 104.png) */}
      <Image
        src="/images/Rectangle 104.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        unoptimized
        className="pointer-events-none object-cover object-center opacity-85"
      />
      {/* Warm frosted veil so all foreground cards stay crisp and legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#DFD7CE]/40 backdrop-blur-[10px] dark:bg-[#141418]/55"
      />

      {/* Foreground Widget Content */}
      <div className="relative z-10 flex h-full flex-col gap-3">
        {/* Top Row: Turntable + 5 Selectable Track/Project Cards */}
        <div className="grid grid-cols-12 gap-2.5">
          {/* Turntable + Full-Size Revolving Dynamic CD (172×156 vinyl cx=81, cy=76.5, diam=117–118) */}
          <div className="relative col-span-6 aspect-[172/156] overflow-hidden rounded-[14px] border border-white/30 bg-[#F4F1EC] shadow-inner">
            <Image
              src="/images/Minimalist White Turntable with Vinyl Record 1.png"
              alt="Minimalist white turntable"
              fill
              unoptimized
              className="object-cover"
            />
            {/* Enlarged CD covering the entire black vinyl platter cleanly */}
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
                  className="relative aspect-square w-full overflow-hidden rounded-full shadow-[0_6px_16px_rgba(0,0,0,0.38)]"
                >
                  <Image
                    src={active.disc}
                    alt={`${active.title} disc artwork`}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-[#ECEBE6]/90 shadow-inner" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Selectable Right Stack (5 Unified Glass Cards) */}
          <div className="col-span-6 flex flex-col justify-between gap-1.5">
            {TRACKS.map((track, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => selectTrack(idx)}
                  className={`group flex items-center justify-between gap-1.5 px-2 py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${GLASS_ITEM_CLASS} ${
                    isSelected
                      ? "bg-white/45 ring-1 ring-[#5A3A22]/50 dark:bg-white/20"
                      : ""
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-1.5">
                    <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-black/10">
                      <Image
                        src={track.disc}
                        alt={track.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 leading-tight">
                      <p className="truncate font-sans text-[10.5px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                        {track.title}
                      </p>
                      <p className="truncate font-mono text-[8px] uppercase tracking-wider text-[#5A3A22]/85 dark:text-[#DFD7CE]/75">
                        {track.subtitle}
                      </p>
                    </div>
                  </div>
                  {track.type === "youtube" ? (
                    <Youtube
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-red-600"
                    />
                  ) : (
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0 text-[#5A3A22]/70 transition-transform group-hover:translate-x-0.5 dark:text-[#DFD7CE]/70"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Row: Pure CSS Glass Social Cards + Live Chennai Clock */}
        <div className="grid grid-cols-12 items-stretch gap-2">
          <div className="col-span-6 flex flex-col gap-1.5">
            <a
              href={PROFILE.links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-9 items-center gap-2 px-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${GLASS_ITEM_CLASS}`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#0A66C2] text-[10px] font-bold text-white shadow-sm">
                in
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate font-sans text-[10.5px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                  LinkedIn
                </p>
                <p className="truncate font-mono text-[8px] uppercase tracking-wider text-[#5A3A22]/85 dark:text-[#DFD7CE]/75">
                  SOUMIK
                </p>
              </div>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-9 items-center gap-2 px-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${GLASS_ITEM_CLASS}`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#1A1918] text-[10px] font-bold text-white shadow-sm">
                𝕏
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate font-sans text-[10.5px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                  X.com
                </p>
                <p className="truncate font-mono text-[8px] uppercase tracking-wider text-[#5A3A22]/85 dark:text-[#DFD7CE]/75">
                  SOUMIK
                </p>
              </div>
            </a>
          </div>

          <div
            aria-label="Current time in Chennai, India (IST)"
            className={`col-span-6 flex items-center justify-center px-3 py-2 text-center font-mono text-[11px] font-semibold tracking-wider text-[#1A1918] tabular-nums dark:text-[#F6F6F4] ${GLASS_ITEM_CLASS}`}
          >
            <span suppressHydrationWarning>{chennaiTime} · CHENNAI</span>
          </div>
        </div>

        {/* Bottom Soft Brown Play Bar */}
        <div className="mt-auto rounded-[14px] border border-[#5A3A22]/25 bg-gradient-to-br from-[#C8B29A] via-[#B49A7E] to-[#9E8265] p-3 text-[#2A1B10] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_6px_16px_rgba(0,0,0,0.12)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[8px] border border-white/30 shadow-sm">
                <Image
                  src={active.disc}
                  alt={active.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="truncate font-sans text-[13px] font-bold text-[#1A120B]">
                  {active.title}
                </p>
                <p className="truncate font-mono text-[9.5px] uppercase tracking-wider text-[#3D2818]">
                  {active.subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[#3D2818]">
              {active.type === "youtube" ? (
                <Youtube aria-hidden="true" className="h-4 w-4 text-red-700" />
              ) : (
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              )}
            </div>
          </div>

          {/* Timestamps + Scrubbing Progress Bar */}
          <div className="mt-2.5">
            <div className="mb-1 flex items-center justify-between font-mono text-[9.5px] font-semibold tabular-nums text-[#3D2818]">
              <span>{formatTime(elapsed)}</span>
              <span>{formatTime(active.durationSec)}</span>
            </div>
            <div
              role="progressbar"
              aria-label="Playback progress"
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
              className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/40"
            >
              <div
                className="h-full rounded-full bg-[#3D2818] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Playback Controls */}
          <div className="mt-2.5 flex items-center justify-between">
            <Volume2
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#3D2818]/80"
            />
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous track"
                onClick={() =>
                  selectTrack((activeIndex - 1 + TRACKS.length) % TRACKS.length)
                }
                className="rounded-sm text-[#2A1B10] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818]"
              >
                <SkipBack className="h-4 w-4 fill-current" />
              </button>
              <button
                type="button"
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={() => setIsPlaying((p) => !p)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3D2818] text-[#F2E9DF] shadow-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818] focus-visible:ring-offset-1"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={() => selectTrack((activeIndex + 1) % TRACKS.length)}
                className="rounded-sm text-[#2A1B10] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2818]"
              >
                <SkipForward className="h-4 w-4 fill-current" />
              </button>
            </div>
            <span className="w-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
