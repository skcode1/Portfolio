"use client";

import { useEffect, useState } from "react";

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
      className="flex h-full flex-col justify-between rounded-[16px] border border-[#5A3A22]/15 bg-gradient-to-br from-white/75 via-[#F7F3EC]/70 to-[#E8DED1]/60 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_8px_22px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/15 dark:from-[#1B1917]/85 dark:via-[#151412]/80 dark:to-[#11100F]/85"
    >
      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C08B63]">
        Chennai · IST (UTC+5:30)
      </span>
      <p
        suppressHydrationWarning
        className="mt-3 font-amatic text-[38px] font-bold leading-none tracking-[0.06em] text-[#1A1918] tabular-nums dark:text-[#F6F6F4]"
      >
        {time}
      </p>
      <p className="mt-2 text-xs text-[var(--muted)]">
        Local clock synced to Asia/Kolkata.
      </p>
    </div>
  );
}
