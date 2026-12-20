"use client";

import { useCallback, useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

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
      resolved === "dark" ? "#171614" : "#FBF8F3"
    );
  }
  window.dispatchEvent(
    new CustomEvent<ThemePreference>("theme-change", { detail: pref })
  );
}

const OPTIONS: {
  value: ThemePreference;
  label: string;
  Icon: typeof Moon;
}[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

export function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "dark" || stored === "light" || stored === "system") {
        setPreference(stored);
      } else {
        setPreference("light");
      }
    } catch {
      setPreference("light");
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "system") {
          document.documentElement.dataset.theme = mediaQuery.matches
            ? "dark"
            : "light";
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
      className="inline-flex items-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = mounted ? preference === value : value === "light";
        return (
          <button
            key={value}
            type="button"
            onClick={() => handleSelect(value)}
            aria-label={`${label} theme`}
            aria-pressed={active}
            title={`${label} theme`}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-[4px] transition-colors duration-150 ${
              active
                ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
