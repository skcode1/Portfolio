"use client";

import { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export type ThemePreference = "dark" | "light" | "system";

const THEME_STORAGE_KEY = "editorial-theme";

function resolveTheme(pref: ThemePreference): "dark" | "light" {
  if (pref === "dark" || pref === "light") {
    return pref;
  }
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

export function applyThemePreference(pref: ThemePreference): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, pref);
  } catch {
    // Ignore storage errors in restricted contexts
  }
  const resolved = resolveTheme(pref);
  document.documentElement.dataset.theme = resolved;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      resolved === "dark" ? "#181A1F" : "#ECEBE6"
    );
  }
  window.dispatchEvent(
    new CustomEvent<ThemePreference>("theme-change", { detail: pref })
  );
}

export function ThemeToggle() {
  const [resolved, setResolved] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "dark" || stored === "light" || stored === "system") {
        setResolved(resolveTheme(stored));
      } else {
        setResolved("light");
      }
    } catch {
      setResolved("light");
    }

    const handleThemeEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ThemePreference>;
      if (customEvent.detail) {
        setResolved(resolveTheme(customEvent.detail));
      }
    };

    window.addEventListener("theme-change", handleThemeEvent);
    return () => {
      window.removeEventListener("theme-change", handleThemeEvent);
    };
  }, []);

  const handleToggle = useCallback(() => {
    const next: ThemePreference = resolved === "dark" ? "light" : "dark";
    setResolved(next);
    applyThemePreference(next);
  }, [resolved]);

  const isDark = mounted && resolved === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative h-[42px] w-[42px] shrink-0 overflow-hidden rounded-full transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] ${
        isDark ? "bg-[#ECEBE6]" : "bg-[#222428]"
      }`}
    >
      <span
        className={`absolute inset-[2px] flex translate-x-[3px] -translate-y-[1px] items-center justify-center rounded-full transition-colors duration-200 ${
          isDark
            ? "bg-[#222428] text-[#ECEBE6] shadow-[inset_0_-3px_3px_rgba(255,255,255,0.16)]"
            : "bg-[#ECEBE6] text-[#111111] shadow-[inset_0_-3px_3px_rgba(90,58,34,0.45)]"
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
