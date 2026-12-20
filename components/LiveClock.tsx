"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

function formatISTHourMinute(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function LiveClock({ className = "" }: { className?: string }) {
  const [timeString, setTimeString] = useState<string>("--:--");

  useEffect(() => {
    const update = () => setTimeString(formatISTHourMinute(new Date()));
    update();

    // Align next tick to minute boundary, then update every minute.
    const now = new Date();
    const msUntilNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutId = setTimeout(() => {
      update();
      intervalId = setInterval(update, 60_000);
    }, Math.max(250, msUntilNextMinute));

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <time
      dateTime={timeString !== "--:--" ? timeString : undefined}
      className={`font-mono text-[11px] uppercase tracking-[0.04em] text-[var(--text-secondary)] tabular-nums ${className}`}
      aria-label={`Current time in Chennai, India: ${timeString} IST`}
    >
      CHENNAI · {timeString} IST
    </time>
  );
}