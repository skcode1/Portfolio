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
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--nav-pill-active)] p-1 shadow-inner transition-transform duration-150 hover:scale-[1.03]"
    >
      <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-[var(--pill-bg)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(17,17,17,0.14)]">
        {isDark ? (
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
