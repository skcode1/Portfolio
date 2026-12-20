"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface VerticalTrainRailProps {
  children: React.ReactNode;
}

export function VerticalTrainRail({ children }: VerticalTrainRailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 35%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  // Slide train from top (0%) to bottom (flush with rail end; consist height = 110px)
  const trainTop = useTransform(
    smoothProgress,
    [0, 1],
    ["0%", "calc(100% - 110px)"]
  );
  const trackFillHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative flex gap-5 sm:gap-7 md:gap-8">
      {/* Left Vertical Railway Track Column */}
      <div
        aria-hidden="true"
        className="relative flex w-8 shrink-0 select-none justify-center"
      >
        {/* Base Sleepers & Parallel Steel Rails */}
        <div className="relative h-full w-4">
          {/* Wooden Sleepers */}
          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent,transparent_10px,rgba(90,58,34,0.32)_10px,rgba(90,58,34,0.32)_13px)] dark:bg-[repeating-linear-gradient(180deg,transparent,transparent_10px,rgba(200,155,116,0.28)_10px,rgba(200,155,116,0.28)_13px)]" />
          {/* Left & Right Parallel Rails */}
          <span className="absolute inset-y-0 left-[2px] w-[1.5px] bg-[#5A3A22]/45 dark:bg-[#C89B74]/40" />
          <span className="absolute inset-y-0 right-[2px] w-[1.5px] bg-[#5A3A22]/45 dark:bg-[#C89B74]/40" />

          {/* Glowing Scroll Progress Rail Fill */}
          <motion.div
            style={{ height: shouldReduceMotion ? "0%" : trackFillHeight }}
            className="absolute inset-x-0 top-0 overflow-hidden"
          >
            <span className="absolute inset-y-0 left-[2px] w-[1.5px] bg-[#5A3A22] dark:bg-[#C89B74]" />
            <span className="absolute inset-y-0 right-[2px] w-[1.5px] bg-[#5A3A22] dark:bg-[#C89B74]" />
          </motion.div>
        </div>

        {/* Top-Down Train (Facing Downward / Roof Toward User) */}
        <motion.div
          style={{
            top: shouldReduceMotion ? "0%" : trainTop,
            willChange: "transform, top",
          }}
          className="absolute left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-[3px]"
        >
          {/* Trailing Carriage 2 (Top-Down Roof) */}
          <div className="relative flex h-7 w-5 flex-col items-center justify-between rounded-[3px] border border-[#5A3A22]/60 bg-[#DFD7CE] py-1 shadow-[0_3px_8px_rgba(0,0,0,0.25)] dark:border-[#C89B74]/50 dark:bg-[#2C2520]">
            <span className="h-1 w-3 rounded-[1px] bg-[#5A3A22]/30 dark:bg-[#C89B74]/35" />
            <span className="h-[1px] w-3.5 bg-[#5A3A22]/25 dark:bg-[#C89B74]/25" />
            <span className="h-1 w-3 rounded-[1px] bg-[#5A3A22]/30 dark:bg-[#C89B74]/35" />
          </div>

          {/* Coupler */}
          <span className="h-[3px] w-[2px] bg-[#5A3A22] dark:bg-[#C89B74]" />

          {/* Trailing Carriage 1 (Top-Down Roof) */}
          <div className="relative flex h-7 w-5 flex-col items-center justify-between rounded-[3px] border border-[#5A3A22]/60 bg-[#C89B74]/85 py-1 shadow-[0_3px_8px_rgba(0,0,0,0.28)] dark:border-[#E8D5C0]/40 dark:bg-[#4A3829]">
            <span className="h-1 w-3 rounded-[1px] bg-white/45 dark:bg-[#F2E0C7]/30" />
            <span className="h-[1px] w-3.5 bg-white/30 dark:bg-[#F2E0C7]/20" />
            <span className="h-1 w-3 rounded-[1px] bg-white/45 dark:bg-[#F2E0C7]/30" />
          </div>

          {/* Coupler */}
          <span className="h-[3px] w-[2px] bg-[#5A3A22] dark:bg-[#C89B74]" />

          {/* Lead Locomotive (Top-Down Roof Facing Outward Toward User) */}
          <div className="relative flex h-9 w-[22px] flex-col items-center justify-between rounded-b-[8px] rounded-t-[4px] border border-[#3A2516] bg-[#5A3A22] p-1 shadow-[0_6px_14px_rgba(0,0,0,0.38)] dark:border-[#F2E0C7]/45 dark:bg-[#C89B74]">
            {/* Roof Ventilation Grille */}
            <span className="h-1.5 w-3 rounded-[1px] bg-[#3A2516]/60 dark:bg-[#5A3A22]/45" />
            {/* Center Chimney / Smoke Stack (facing straight out at user) */}
            <span className="h-2.5 w-2.5 rounded-full border border-[#F2E0C7]/60 bg-[#26170D] shadow-inner dark:border-[#1A1918]/50 dark:bg-[#3A2516]" />
            {/* Twin Front Headlights at Nose */}
            <div className="flex w-full items-center justify-between px-[1px]">
              <span className="h-1 w-1 rounded-full bg-[#FFF5D6] shadow-[0_0_5px_rgba(255,245,214,0.95)]" />
              <span className="h-1 w-1 rounded-full bg-[#FFF5D6] shadow-[0_0_5px_rgba(255,245,214,0.95)]" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Column: Experience Cards */}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

