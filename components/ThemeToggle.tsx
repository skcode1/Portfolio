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
      className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[#4A3525]/25 bg-[#ECEBE6] text-[#111111] shadow-[0_2px_0_#4A3525] transition-all duration-150 active:translate-y-[1px] active:shadow-[0_1px_0_#4A3525] dark:border-[var(--line-strong)] dark:bg-[var(--surface)] dark:text-[var(--fg)] dark:shadow-[0_2px_0_var(--earth-rim)]"
    >
      {isDark ? (
        <Moon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
