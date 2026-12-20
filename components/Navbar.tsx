"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

interface NavItem {
  id: string;
  label: string;
  href: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "HOME", href: "/#top", sectionId: "top" },
  { id: "about", label: "ABOUT", href: "/#about", sectionId: "about" },
  { id: "projects", label: "PROJECTS", href: "/#work", sectionId: "work" },
  { id: "stack", label: "STACK", href: "/#stack", sectionId: "stack" },
  {
    id: "experience",
    label: "EXPERIENCE",
    href: "/#experience",
    sectionId: "experience",
  },
  { id: "contact", label: "CONTACT", href: "/#contact", sectionId: "contact" },
];

const HASH_TO_NAV_ID: Record<string, string> = {
  "#top": "home",
  "#about": "about",
  "#work": "projects",
  "#stack": "stack",
  "#experience": "experience",
  "#contact": "contact",
};

const SECTION_TO_NAV_ID: Record<string, string> = {
  work: "projects",
  stack: "stack",
  experience: "experience",
  about: "about",
  contact: "contact",
};

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Route-aware initialization & URL hash sync
  useEffect(() => {
    if (pathname.startsWith("/work")) {
      setActiveId("projects");
      return;
    }
    if (pathname !== "/") {
      setActiveId("home");
      return;
    }
    const mapped = HASH_TO_NAV_ID[window.location.hash];
    if (mapped) {
      setActiveId(mapped);
    } else {
      setActiveId("home");
    }
  }, [pathname]);

  // Frosted scroll backdrop + IntersectionObserver section tracking on /
  useEffect(() => {
    let rafId = 0;

    const handleScrollCheck = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 10);

      if (pathname !== "/") return;

      if (y < 140) {
        setActiveId("home");
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveId("contact");
      }
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(handleScrollCheck);
      }
    };

    handleScrollCheck();
    window.addEventListener("scroll", onScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (pathname === "/") {
      const heroEl = document.querySelector<HTMLElement>(
        'section[aria-labelledby="hero-heading"]'
      );
      const sectionEls = Object.keys(SECTION_TO_NAV_ID)
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      observer = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 140) {
            setActiveId("home");
            return;
          }
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const targetId = entry.target.id;
            if (!targetId && entry.target === heroEl) {
              setActiveId("home");
            } else if (targetId && SECTION_TO_NAV_ID[targetId]) {
              setActiveId(SECTION_TO_NAV_ID[targetId]);
            }
          }
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      if (heroEl) observer.observe(heroEl);
      for (const el of sectionEls) {
        observer.observe(el);
      }
    }

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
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

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    setActiveId(item.id);
    setMobileOpen(false);

    if (pathname !== "/") return;

    event.preventDefault();
    if (item.sectionId === "top") {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    } else {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    }
    window.history.replaceState(null, "", `#${item.sectionId}`);
  };

  const resolveHref = (item: NavItem) =>
    pathname === "/" ? `#${item.sectionId}` : item.href;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "border-b border-[var(--line)] bg-[var(--header-scrolled)] backdrop-blur-xl"
            : "border-b border-transparent bg-[var(--bg)]"
        }`}
      >
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-4 px-8 py-4 lg:px-14">
          {/* Left Zone — Light Mode Exact PNG Lockup + Dark Mode Obsidian Lockup */}
          <Link
            href={pathname === "/" ? "#top" : "/#top"}
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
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
              className="h-10 w-auto select-none object-contain dark:hidden sm:h-11"
            />
            <span className="hidden items-center gap-3 dark:flex">
              <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#18181B]">
                <Image
                  src="/images/avatar.png"
                  alt="Soumik Kar"
                  width={40}
                  height={40}
                  priority
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col">
                <span className="font-script text-[26px] font-bold leading-none text-[#FAFAFA]">
                  Soumik Kar
                </span>
                <span className="mt-0.5 font-mono text-[11px] tracking-tight text-[#A1A1AA]">
                  AI &amp; Full-Stack Engineer
                </span>
              </span>
            </span>
          </Link>

          {/* Center Zone — Horizontal Nav Links + Sculpted Curved Rectangular Spring Pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em] md:flex lg:gap-3"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={resolveHref(item)}
                  onClick={(e) => handleNavClick(e, item)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-[12px] px-4 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 ${
                    isActive
                      ? "font-medium text-[var(--fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavRectPill"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                              mass: 0.8,
                            }
                      }
                      className="nav-sculpted-pill absolute inset-0 z-0"
                    />
                  )}
                  {hoveredId === item.id && !isActive && (
                    <motion.span
                      layoutId="hoverNavRectGhost"
                      aria-hidden="true"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 460, damping: 34 }
                      }
                      className="absolute inset-0 z-0 rounded-[12px] bg-[var(--surface-2)]/70"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Zone — ⌘K + Layered Theme Switch + Sculpted CTA */}
          <div className="flex shrink-0 items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-command-palette"))
              }
              aria-label="Open command palette"
              title="Command palette (⌘K)"
              className="hidden h-[36px] items-center justify-center rounded-[12px] border border-[var(--nav-pill-border)] bg-[var(--nav-pill-bg)] px-3 font-mono text-[11px] font-medium text-[var(--muted)] shadow-[var(--nav-pill-shadow)] transition-transform duration-150 hover:scale-[1.02] hover:text-[var(--fg)] active:scale-[0.98] sm:inline-flex"
            >
              <kbd className="font-mono">⌘K</kbd>
            </button>

            <ThemeToggle />

            <Link
              href={resolveHref(NAV_ITEMS[5])}
              onClick={(e) => handleNavClick(e, NAV_ITEMS[5])}
              className="sculpted-cta-pill !hidden !h-[40px] min-w-[124px] !px-5 font-mono !text-[11px] uppercase tracking-[0.08em] md:!inline-flex"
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
              className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] border border-[var(--nav-pill-border)] bg-[var(--nav-pill-bg)] text-[var(--fg)] shadow-[var(--nav-pill-shadow)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] md:hidden"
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
            className="border-b border-[var(--line)] bg-[var(--bg)] px-8 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={resolveHref(item)}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`block rounded-[12px] px-4 py-2 transition-colors ${
                        isActive
                          ? "nav-sculpted-pill font-medium text-[var(--fg)]"
                          : "text-[var(--muted)] hover:text-[var(--fg)]"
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
                  className="inline-flex h-[40px] items-center justify-center rounded-[12px] border border-[var(--nav-pill-border)] bg-[var(--nav-pill-bg)] px-4 font-mono text-xs text-[var(--fg)] shadow-[var(--nav-pill-shadow)]"
                >
                  ⌘K
                </button>
                <Link
                  href={resolveHref(NAV_ITEMS[5])}
                  onClick={(e) => handleNavClick(e, NAV_ITEMS[5])}
                  className="sculpted-cta-pill !h-[40px] flex-1 !px-5 font-mono !text-[11px] uppercase tracking-[0.08em]"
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
