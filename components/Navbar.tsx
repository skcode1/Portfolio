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
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "HOME", href: "/" },
  { id: "about", label: "ABOUT", href: "/about" },
  { id: "projects", label: "PROJECTS", href: "/projects" },
  { id: "stack", label: "STACK", href: "/stack" },
  { id: "experience", label: "EXPERIENCE", href: "/experience" },
  { id: "contact", label: "CONTACT", href: "/contact" },
];

function getActiveId(path: string): string {
  if (path === "/") return "home";
  if (path.startsWith("/about")) return "about";
  if (path.startsWith("/projects") || path.startsWith("/work")) {
    return "projects";
  }
  if (path.startsWith("/stack")) return "stack";
  if (path.startsWith("/experience")) return "experience";
  if (path.startsWith("/contact")) return "contact";
  return "home";
}

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const activeId = getActiveId(pathname);

  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const handleScrollCheck = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 10);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(handleScrollCheck);
      }
    };

    handleScrollCheck();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
          isScrolled
            ? "border-b border-[var(--line)] bg-[var(--header-scrolled)] backdrop-blur-md"
            : "border-b border-transparent bg-[var(--bg)]"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-[5%] pb-5 pt-6 sm:px-10 lg:px-[72px] xl:px-[96px]">
          {/* Left Zone (flex-1 push for balanced center) */}
          <div className="flex flex-1 items-center justify-start">
            <Link
              href="/"
              aria-label="Soumik Kar — AI & Full-Stack Engineer"
              className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <Image
                src="/images/brand-lockup.png"
                alt="Soumik Kar — AI & Full-Stack Engineer"
                width={260}
                height={42}
                priority
                unoptimized
                className="light-only h-10 w-auto select-none object-contain dark:hidden"
              />
              <span className="dark-only hidden items-center gap-3 dark:flex">
                <span className="h-[42px] w-[42px] shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#18181B]">
                  <Image
                    src="/images/avatar.png"
                    alt="Soumik Kar"
                    width={42}
                    height={42}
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
          </div>

          {/* Center Zone */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden items-center gap-4 font-mono text-[11.5px] uppercase tracking-[0.06em] lg:flex lg:gap-4 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setHoveredId(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-[12px] px-3 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 xl:px-4 ${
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
                              damping: 32,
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

          {/* Right Zone (flex-1 push for symmetric alignment) */}
          <div className="flex flex-1 items-center justify-end gap-4">
            <ThemeToggle />

            <Link
              href="/contact"
              className="sculpted-cta-pill !hidden !h-[40px] min-w-[116px] !px-5 font-mono !text-[11px] uppercase tracking-[0.08em] lg:!inline-flex"
            >
              GET IN TOUCH
            </Link>

            {/* Mobile Menu Toggle (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] border border-[var(--nav-pill-border)] bg-[var(--nav-pill-bg)] text-[var(--fg)] shadow-[var(--nav-pill-shadow)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (< 1024px) */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-b border-[var(--line)] bg-[var(--bg)] px-[5%] py-4 sm:px-10 lg:hidden"
          >
            <ul className="flex flex-col gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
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
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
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
