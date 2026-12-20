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
    offset: ["start 65%", "end 35%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  // Move train from top (0%) to bottom (100%) of the track
  const trainY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const trackFill = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative flex gap-6 md:gap-8">
      {/* Left Vertical Railway Track Column (NO overflow-hidden so train is never clipped) */}
      <div
        aria-hidden="true"
        className="relative flex w-10 shrink-0 select-none justify-center"
      >
        {/* Parallel Steel Rails + Wooden Sleepers */}
        <div className="relative h-full w-4">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent,transparent_10px,rgba(90,58,34,0.35)_10px,rgba(90,58,34,0.35)_13px)] dark:bg-[repeating-linear-gradient(180deg,transparent,transparent_10px,rgba(200,155,116,0.32)_10px,rgba(200,155,116,0.32)_13px)]" />
          <span className="absolute inset-y-0 left-[2px] w-[1.5px] bg-[#5A3A22]/50 dark:bg-[#C89B74]/45" />
          <span className="absolute inset-y-0 right-[2px] w-[1.5px] bg-[#5A3A22]/50 dark:bg-[#C89B74]/45" />

          {/* Glowing Progressed Track Overlay */}
          <motion.div
            style={{ height: shouldReduceMotion ? "0%" : trackFill }}
            className="absolute inset-x-0 top-0 overflow-hidden"
          >
            <span className="absolute inset-y-0 left-[2px] w-[1.5px] bg-[#5A3A22] dark:bg-[#F2E0C7]" />
            <span className="absolute inset-y-0 right-[2px] w-[1.5px] bg-[#5A3A22] dark:bg-[#F2E0C7]" />
          </motion.div>
        </div>

        {/* Moving Train Wrapper: top tracks 0% -> 100%, -translate-y-[85%] keeps nose at the line */}
        <motion.div
          style={{
            top: shouldReduceMotion ? "0%" : trainY,
            willChange: "top",
          }}
          className="pointer-events-none absolute left-1/2 z-30 flex -translate-x-1/2 -translate-y-[85%] flex-col items-center gap-[3px]"
        >
          {/* Trailing Carriage 2 (Top-Down Roof) */}
          <div className="flex h-7 w-5 flex-col items-center justify-between rounded-[3px] border border-[#5A3A22]/70 bg-[#DFD7CE] py-1 shadow-[0_4px_10px_rgba(0,0,0,0.35)] dark:border-[#C89B74]/60 dark:bg-[#2C2520]">
            <span className="h-1 w-3 rounded-[1px] bg-[#5A3A22]/35 dark:bg-[#C89B74]/40" />
            <span className="h-1 w-3 rounded-[1px] bg-[#5A3A22]/35 dark:bg-[#C89B74]/40" />
          </div>

          <span className="h-[3px] w-[2px] bg-[#5A3A22] dark:bg-[#C89B74]" />

          {/* Trailing Carriage 1 (Top-Down Roof) */}
          <div className="flex h-7 w-5 flex-col items-center justify-between rounded-[3px] border border-[#5A3A22]/70 bg-[#C89B74] py-1 shadow-[0_4px_10px_rgba(0,0,0,0.38)] dark:border-[#F2E0C7]/50 dark:bg-[#4A3829]">
            <span className="h-1 w-3 rounded-[1px] bg-white/50 dark:bg-[#F2E0C7]/35" />
            <span className="h-1 w-3 rounded-[1px] bg-white/50 dark:bg-[#F2E0C7]/35" />
          </div>

          <span className="h-[3px] w-[2px] bg-[#5A3A22] dark:bg-[#C89B74]" />

          {/* Lead Locomotive (Top-Down Roof Facing Outward Toward User) */}
          <div className="relative flex h-10 w-[24px] flex-col items-center justify-between rounded-b-[9px] rounded-t-[4px] border border-[#3A2516] bg-[#5A3A22] p-1 shadow-[0_8px_18px_rgba(0,0,0,0.5)] dark:border-[#F2E0C7]/60 dark:bg-[#C89B74]">
            <span className="h-1.5 w-3.5 rounded-[1px] bg-[#3A2516]/60 dark:bg-[#5A3A22]/50" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#F2E0C7]/80 bg-[#1F120A] shadow-inner dark:border-[#1A1918]/50 dark:bg-[#3A2516]" />
            <div className="flex w-full items-center justify-between px-[1px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFF5D6] shadow-[0_0_8px_rgba(255,245,214,1)]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFF5D6] shadow-[0_0_8px_rgba(255,245,214,1)]" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Column: Experience Cards */}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
