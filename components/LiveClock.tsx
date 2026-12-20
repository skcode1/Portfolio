"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

function formatISTTime(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function LiveClock({ className = "" }: { className?: string }) {
  const [timeString, setTimeString] = useState<string>("--:--:--");

  useEffect(() => {
    setTimeString(formatISTTime(new Date()));
    const interval = setInterval(() => {
      setTimeString(formatISTTime(new Date()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <time
      dateTime={timeString !== "--:--:--" ? timeString : undefined}
      className={`font-condensed text-[22px] font-semibold leading-none tracking-[0.05em] text-[var(--text-primary)] tabular-nums sm:text-[24px] ${className}`}
      aria-label={`Current time in Chennai, India: ${timeString} IST`}
    >
      {timeString} IST
    </time>
  );
}
