import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { CommandPaletteTrigger } from "@/components/CommandPalette";
import { LiveClock } from "@/components/LiveClock";
import { MobileNav } from "@/components/MobileNav";

const NAV_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "Work", href: "/#work" },
  { label: "Lab", href: "/#lab" },
  { label: "Open Source", href: "/#open-source" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="relative mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-6">
        {/* Left: Circular monogram badge + stacked identity */}
        <Link
          href="/#top"
          aria-label={`${PROFILE.name} — Back to top`}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[12px] font-semibold text-[var(--text-primary)]">
            {PROFILE.monogram}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--text-secondary)]">
              SYSTEMS &amp; AI ENGINEER
            </span>
          </span>
        </Link>

        {/* Center: Minimal inline navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-3">
          <LiveClock className="hidden lg:inline-block" />
          <CommandPaletteTrigger />
          <Link
            href="/#contact"
            className="hidden items-center gap-1 rounded-[4px] bg-[var(--text-primary)] px-[14px] py-[8px] text-[12px] font-medium text-[var(--bg-canvas)] transition-opacity duration-150 hover:opacity-90 sm:inline-flex"
          >
            <span>Get in touch →</span>
          </Link>
          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
