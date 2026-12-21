"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function AboutMiniClock() {
  const [time, setTime] = useState("-- : -- : --");

  useEffect(() => {
    const tick = () => {
      const raw = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(raw.replaceAll(":", " : "));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      aria-label="Current local time in Chennai, India"
      className="relative flex h-full flex-col items-center justify-center pt-5"
    >
      {/* Fixed Brass wall pin / nail */}
      <div className="absolute top-0 z-20 h-3 w-3 rounded-full border border-[#5A3A22]/50 bg-[#C89B74] shadow-sm dark:border-black/40" />

      {/* Swinging cords + wood-grain sticker clock */}
      <div className="animate-clock-pendulum flex h-full w-full flex-col items-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 180 28"
          className="pointer-events-none z-10 -mt-3.5 h-7 w-44 text-[#5A3A22]/60 dark:text-[#C89B74]/70"
        >
          <line x1="90" y1="0" x2="22" y2="28" stroke="currentColor" strokeWidth="1.25" />
          <line x1="90" y1="0" x2="158" y2="28" stroke="currentColor" strokeWidth="1.25" />
        </svg>

        {/* Wood-grain Sticker Wall Clock Plaque */}
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] border-[3px] border-[#F6F5F1] shadow-[0_12px_28px_rgba(0,0,0,0.4)] dark:border-[#E4E4E7]">
          <Image
            alt="Hanging wall clock plaque"
            className="object-cover"
            fill
            src="/images/Group 3016528.png"
            unoptimized
          />

          {/* Subtle scrim so all clock text stays crisp over wood grain */}
          <div className="relative z-10 flex h-full flex-col justify-between bg-black/30 p-5 backdrop-blur-[0.5px]">
            <p className="font-amatic text-[20px] font-bold uppercase tracking-[0.12em] text-[#F6F5F1]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              Chennai · IST (UTC+5:30)
            </p>

            <div
              suppressHydrationWarning
              className="my-2 font-amatic text-[clamp(3rem,5vw,4.25rem)] font-bold leading-none tracking-[0.12em] text-[#F6F5F1] tabular-nums drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            >
              {time}
            </div>

            <p className="font-amatic text-[18px] font-bold tracking-[0.06em] text-[#F6F5F1]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              Local clock synced to Asia/Kolkata.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
