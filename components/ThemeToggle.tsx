"use client";

import { useCallback, useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

export type ThemePreference = "dark" | "light" | "system";

function resolveTheme(pref: ThemePreference): "dark" | "light" {
  if (pref === "dark" || pref === "light") {
    return pref;
  }
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }
  return "dark";
}

export function applyThemePreference(pref: ThemePreference): void {
  try {
    localStorage.setItem("theme", pref);
  } catch {
    // Ignore storage errors in restricted contexts
  }
  const resolved = resolveTheme(pref);
  document.documentElement.dataset.theme = resolved;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      resolved === "light" ? "#F3F6FA" : "#0F1B2D",
    );
  }
  window.dispatchEvent(
    new CustomEvent<ThemePreference>("theme-change", { detail: pref }),
  );
}

const OPTIONS: {
  value: ThemePreference;
  label: string;
  Icon: typeof Moon;
}[] = [
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "light", label: "Light", Icon: Sun },
  { value: "system", label: "System", Icon: Monitor },
];

export function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light" || stored === "system") {
        setPreference(stored);
      } else {
        setPreference("system");
      }
    } catch {
      setPreference("dark");
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleMediaChange = () => {
      try {
        const stored = localStorage.getItem("theme");
        if (!stored || stored === "system") {
          document.documentElement.dataset.theme = mediaQuery.matches
            ? "light"
            : "dark";
        }
      } catch {
        // Ignore
      }
    };

    const handleThemeEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ThemePreference>;
      if (customEvent.detail) {
        setPreference(customEvent.detail);
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    window.addEventListener("theme-change", handleThemeEvent);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("theme-change", handleThemeEvent);
    };
  }, []);

  const handleSelect = useCallback((next: ThemePreference) => {
    setPreference(next);
    applyThemePreference(next);
  }, []);

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center rounded-pill border border-line bg-surface p-0.5"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = mounted ? preference === value : value === "dark";
        return (
          <button
            key={value}
            type="button"
            onClick={() => handleSelect(value)}
            aria-label={`${label} theme`}
            aria-pressed={active}
            title={`${label} theme`}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-pill transition-colors duration-150 ${
              active
                ? "bg-accent-soft text-accent"
                : "text-muted hover:bg-surface-hover hover:text-fg"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
