"use client";

import { useCallback, useEffect, useState } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

export type ThemePreference = "dark" | "light" | "system";

const THEME_STORAGE_KEY = "theme";

function readCookieTheme(): "dark" | "light" | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)theme=(dark|light)/);
  return match ? (match[1] as "dark" | "light") : null;
}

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

function commitThemeToDOM(
  resolved: "dark" | "light",
  pref: ThemePreference
): void {
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      resolved === "dark" ? "#09090B" : "#ECEBE6"
    );
  }
  window.dispatchEvent(
    new CustomEvent<ThemePreference>("theme-change", { detail: pref })
  );
}

export function applyThemePreference(
  pref: ThemePreference,
  useTransition = true
): void {
  const resolved = resolveTheme(pref);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, pref);
  } catch {
    // Ignore storage errors in restricted contexts
  }

  try {
    document.cookie = `theme=${resolved}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted contexts
  }

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const docWithTransition = document as Document & {
    startViewTransition?: (callback: () => void) => void;
  };

  if (
    useTransition &&
    !reduced &&
    typeof docWithTransition.startViewTransition === "function"
  ) {
    docWithTransition.startViewTransition(() => {
      commitThemeToDOM(resolved, pref);
    });
  } else {
    commitThemeToDOM(resolved, pref);
  }
}

export function ThemeToggle() {
  const [resolved, setResolved] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);

    const readInitial = (): "light" | "dark" => {
      const domTheme = document.documentElement.dataset.theme;
      if (domTheme === "dark" || domTheme === "light") {
        return domTheme;
      }
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "dark" || stored === "light" || stored === "system") {
          return resolveTheme(stored);
        }
      } catch {
        // Ignore
      }
      return readCookieTheme() ?? resolveTheme("system");
    };

    setResolved(readInitial());

    const handleThemeEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ThemePreference>;
      if (customEvent.detail) {
        setResolved(resolveTheme(customEvent.detail));
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const nextPref =
        event.newValue === "dark" ||
        event.newValue === "light" ||
        event.newValue === "system"
          ? event.newValue
          : "system";
      const nextResolved = resolveTheme(nextPref);
      setResolved(nextResolved);
      commitThemeToDOM(nextResolved, nextPref);
    };

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (!stored || stored === "system") {
          const nextResolved = mediaQuery.matches ? "dark" : "light";
          setResolved(nextResolved);
          commitThemeToDOM(nextResolved, "system");
        }
      } catch {
        // Ignore
      }
    };

    window.addEventListener("theme-change", handleThemeEvent);
    window.addEventListener("storage", handleStorage);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      window.removeEventListener("theme-change", handleThemeEvent);
      window.removeEventListener("storage", handleStorage);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  const isDark = mounted && resolved === "dark";

  const handleToggle = useCallback(() => {
    const next: "light" | "dark" = isDark ? "light" : "dark";
    setResolved(next);
    applyThemePreference(next, true);
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={handleToggle}
        className="relative inline-flex h-[38px] w-[68px] shrink-0 items-center overflow-hidden rounded-full border border-[#2A2D34]/20 px-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 dark:border-white/15"
      >
        {/* 5 Layered Overlapping Capsules (Group 15.svg stepped fan) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#ECEBE6]"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-[58px] rounded-full bg-[#A8ADB5] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark ? "translate-x-[10px]" : "translate-x-0"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-[50px] rounded-full bg-[#686D76] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark ? "translate-x-[18px]" : "translate-x-0"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-[42px] rounded-full bg-[#2F333B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark ? "translate-x-[26px]" : "translate-x-0"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-[34px] rounded-full bg-[#1B1E23] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isDark ? "translate-x-[34px]" : "translate-x-0"
          }`}
        />

        {/* Sliding Tactile Thumb Pill */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ x: isDark ? 28 : 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 30, mass: 0.8 }
          }
          className={`relative z-10 h-[34px] w-[32px] rounded-full transition-colors duration-200 ${
            isDark
              ? "border-[2px] border-[#2A2D34] bg-[#ECEBE6] shadow-[0_0_12px_rgba(236,235,230,0.22)]"
              : "border-[2px] border-[#E5E4DF] bg-[#1F2227] shadow-[0_4px_10px_rgba(0,0,0,0.28)]"
          }`}
        />
      </button>
    </MotionConfig>
  );
}
