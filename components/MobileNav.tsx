"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#4A3525]/25 bg-[#ECEBE6] text-[#111111] shadow-[0_2px_0_#4A3525] transition-all active:translate-y-[1px] active:shadow-[0_1px_0_#4A3525] dark:border-[var(--line-strong)] dark:bg-[var(--surface)] dark:text-[var(--fg)]"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full z-50 border-b border-[#4A3525]/15 bg-[#ECEBE6] px-6 py-4 dark:border-[var(--line)] dark:bg-[var(--bg)]"
        >
          <ul className="flex flex-col gap-1.5 font-mono text-xs uppercase tracking-[0.08em]">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-full px-4 py-2 transition-colors ${
                    item.active
                      ? "border border-[#4A3525]/15 bg-[#DFD7CE] font-medium text-[#111111] shadow-[inset_0_2px_4px_rgba(74,53,37,0.22)] dark:border-[var(--line)] dark:bg-[var(--surface-recessed)] dark:text-[var(--fg)]"
                      : "text-[#2A2D34] hover:text-[#111111] dark:text-[var(--muted)] dark:hover:text-[var(--fg)]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#222428] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#ECEBE6] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(17,17,17,0.18)]"
              >
                GET IN TOUCH
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
