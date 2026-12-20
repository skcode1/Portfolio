"use client";

import { useEffect, useState, type ReactNode } from "react";

function formatISTClock(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

function TactilePill({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center justify-between gap-4 rounded-full border border-[#4A3525]/25 bg-[#ECEBE6] px-5 py-2.5 shadow-[0_4px_0_#4A3525] dark:border-[var(--line-strong)] dark:bg-[var(--surface)] dark:shadow-[0_4px_0_var(--earth-rim)]">
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[#4A3525] dark:bg-[var(--earth-rim)]"
      />
      <span className="font-condensed text-lg font-semibold uppercase leading-none tracking-[0.06em] text-[#111111] dark:text-[var(--fg)] sm:text-xl">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-[#4A3525] dark:bg-[var(--earth-rim)]"
      />
    </div>
  );
}

export function LocationClockPills() {
  const [istTime, setIstTime] = useState<string>("--:--:--");

  useEffect(() => {
    setIstTime(formatISTClock(new Date()));
    const intervalId = setInterval(() => {
      setIstTime(formatISTClock(new Date()));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="mt-9 flex flex-wrap items-center gap-4">
      <TactilePill>CHENNAI, TAMIL NADU, INDIA</TactilePill>

      <TactilePill>
        <time
          dateTime={istTime !== "--:--:--" ? istTime : undefined}
          suppressHydrationWarning
          aria-label={`Current time in Chennai, India: ${istTime} IST`}
          className="tabular-nums"
        >
          {istTime} IST
        </time>
      </TactilePill>
    </div>
  );
}
