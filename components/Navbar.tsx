"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavItem {
  id: string;
  label: string;
  anchor: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "top", label: "HOME", anchor: "#top" },
  { id: "about", label: "ABOUT", anchor: "#about" },
  { id: "work", label: "PROJECTS", anchor: "#work" },
  { id: "stack", label: "STACK", anchor: "#stack" },
  { id: "experience", label: "EXPERIENCE", anchor: "#experience" },
  { id: "contact", label: "CONTACT", anchor: "#contact" },
];

const SECTION_ORDER = ["top", "work", "stack", "experience", "about", "contact"];

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/work")) {
      setActiveId("work");
    } else if (pathname !== "/") {
      setActiveId("top");
    }
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 10);

      if (pathname !== "/") return;

      if (y < 120) {
        setActiveId("top");
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveId("contact");
        return;
      }

      const candidates = SECTION_ORDER.filter((id) => id !== "top")
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return { id, top: el.getBoundingClientRect().top };
        })
        .filter((entry): entry is { id: string; top: number } => entry !== null)
        .sort((a, b) => a.top - b.top);

      let current = "top";
      for (const item of candidates) {
        if (item.top <= 180) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileOpen]);

  const resolveHref = (anchor: string) =>
    pathname === "/" ? anchor : `/${anchor}`;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "border-b border-[#1A1918]/10 bg-[#ECEBE6]/85 backdrop-blur-md dark:border-[var(--line)] dark:bg-[var(--bg)]/85"
            : "border-b border-transparent bg-[#ECEBE6] dark:bg-[var(--bg)]"
        }`}
      >
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-4 px-8 py-4 lg:px-14">
          {/* Left Zone — Exact Brand Lockup */}
          <Link
            href={resolveHref("#top")}
            aria-label="Soumik Kar — AI & Full-Stack Engineer"
            className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            <Image
              src="/images/brand-lockup.png"
              alt="Soumik Kar — AI & Full-Stack Engineer"
              width={265}
              height={44}
              priority
              unoptimized
              className="h-10 w-auto select-none object-contain sm:h-11"
            />
          </Link>

          {/* Center Zone — Horizontal Nav Links + Active #5A3A22 Inner-Shadow Pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#2A2D34] dark:text-[var(--muted)] md:flex lg:gap-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={resolveHref(item.anchor)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-[100px] px-4 py-1 transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-[#111111] dark:text-[var(--fg)]"
                      : "text-[#2A2D34] hover:text-[#111111] dark:text-[var(--muted)] dark:hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-[100px] bg-[#ECEBE6] shadow-[inset_0_-4px_3px_0_#5A3A22] dark:bg-[var(--surface-recessed)] dark:shadow-[inset_0_-4px_3px_0_var(--earth-rim)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Zone — Layered Theme Switch + Sculpted Dark Pill CTA */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-command-palette"))
              }
              aria-label="Open command palette"
              title="Command palette (⌘K)"
              className="hidden h-[36px] items-center justify-center rounded-[100px] bg-[#ECEBE6] px-3 font-mono text-[11px] font-medium text-[#2A2D34] shadow-[inset_0_-3px_3px_0_rgba(90,58,34,0.45)] transition-transform duration-150 hover:scale-[1.02] hover:text-[#111111] active:scale-[0.98] dark:bg-[var(--surface)] dark:text-[var(--fg)] sm:inline-flex"
            >
              <kbd className="font-mono">⌘K</kbd>
            </button>

            <ThemeToggle />

            <Link
              href={resolveHref("#contact")}
              className="hidden h-[40px] min-w-[124px] items-center justify-center whitespace-nowrap rounded-[100px] bg-[#1E2024] px-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#ECEBE6] shadow-[inset_0_-4px_4px_rgba(255,255,255,0.14),0_2px_4px_rgba(0,0,0,0.12)] transition-all hover:scale-[1.02] hover:bg-[#111111] active:scale-[0.98] md:inline-flex"
            >
              GET IN TOUCH
            </Link>

            {/* Mobile Menu Toggle (< 768px) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="flex h-[40px] w-[40px] items-center justify-center rounded-[100px] bg-[#ECEBE6] text-[#111111] shadow-[inset_0_-4px_3px_0_#5A3A22] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] dark:bg-[var(--surface)] dark:text-[var(--fg)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (< 768px) */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-b border-[#1A1918]/10 bg-[#ECEBE6] px-8 py-4 dark:border-[var(--line)] dark:bg-[var(--bg)] md:hidden"
          >
            <ul className="flex flex-col gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={resolveHref(item.anchor)}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-[100px] px-4 py-2 transition-colors ${
                        isActive
                          ? "bg-[#ECEBE6] font-medium text-[#111111] shadow-[inset_0_-4px_3px_0_#5A3A22] dark:bg-[var(--surface-recessed)] dark:text-[var(--fg)]"
                          : "text-[#2A2D34] hover:text-[#111111] dark:text-[var(--muted)] dark:hover:text-[var(--fg)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(new Event("open-command-palette"));
                  }}
                  className="inline-flex h-[40px] items-center justify-center rounded-[100px] bg-[#ECEBE6] px-4 font-mono text-xs text-[#111111] shadow-[inset_0_-4px_3px_0_#5A3A22] dark:bg-[var(--surface)] dark:text-[var(--fg)]"
                >
                  ⌘K
                </button>
                <Link
                  href={resolveHref("#contact")}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-[40px] flex-1 items-center justify-center rounded-[100px] bg-[#1E2024] px-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#ECEBE6] shadow-[inset_0_-4px_4px_rgba(255,255,255,0.14),0_2px_4px_rgba(0,0,0,0.12)]"
                >
                  GET IN TOUCH
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </MotionConfig>
  );
}
