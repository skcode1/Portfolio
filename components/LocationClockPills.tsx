"use client";

import { useEffect, useState } from "react";

function formatISTSpaced(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const h = parts.find((p) => p.type === "hour")?.value ?? "00";
  const m = parts.find((p) => p.type === "minute")?.value ?? "00";
  const s = parts.find((p) => p.type === "second")?.value ?? "00";
  return `${h} : ${m} : ${s}`;
}

export function LocationClockPills() {
  const [time, setTime] = useState<string>("-- : -- : --");

  useEffect(() => {
    setTime(formatISTSpaced());
    const id = setInterval(() => {
      setTime(formatISTSpaced());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Location Pill */}
      <div className="tactile-amatic-pill select-none">
        <span aria-hidden="true" className="tactile-amatic-dot" />
        <span className="font-amatic text-[20px] font-bold uppercase leading-none tracking-[0.03em] text-[var(--fg)] sm:text-[21px]">
          CHENNAI, TAMIL NADU, INDIA
        </span>
        <span aria-hidden="true" className="tactile-amatic-dot" />
      </div>

      {/* Live IST Clock Pill */}
      <div
        className="tactile-amatic-pill select-none"
        aria-label="Current time in Chennai, India (IST)"
      >
        <span aria-hidden="true" className="tactile-amatic-dot" />
        <time
          suppressHydrationWarning
          className="min-w-0 text-center font-amatic text-[20px] font-bold leading-none tracking-[0.03em] text-[var(--fg)] tabular-nums sm:text-[21px]"
        >
          {time}
        </time>
        <span aria-hidden="true" className="tactile-amatic-dot" />
      </div>
    </div>
  );
}
