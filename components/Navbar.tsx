import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MobileNav } from "@/components/MobileNav";

const NAV_LINKS = [
  { label: "HOME", href: "/#top", active: true },
  { label: "ABOUT", href: "/#about" },
  { label: "PROJECTS", href: "/#work" },
  { label: "STACK", href: "/#stack" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "CONTACT", href: "/#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <div className="relative mx-auto flex h-20 max-w-[1120px] items-center justify-between gap-4 px-6">
        {/* Left: Circular avatar + Calligraphic script + Mono subtitle */}
        <Link
          href="/#top"
          aria-label={`${PROFILE.name} — Back to top`}
          className="flex shrink-0 items-center gap-3.5"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--espresso)]/20 bg-[var(--nav-pill-active)]">
            <Image
              src="/images/avatar.png"
              alt="Soumik Kar"
              fill
              priority
              sizes="44px"
              className="object-cover"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-script text-[28px] leading-[0.95] text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
            <span className="mt-1 font-mono text-[11px] tracking-[0.02em] text-[var(--text-secondary)]">
              AI &amp; Full-Stack Engineer
            </span>
          </span>
        </Link>

        {/* Center: Navigation links with recessed HOME pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium tracking-[0.06em] transition-colors duration-150 ${
                item.active
                  ? "bg-[#DFD7CE] text-[#111111] shadow-inner dark:bg-[var(--nav-pill-active)] dark:text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Layered circular theme toggle + dark pill CTA */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden items-center justify-center rounded-full border border-[#111111] bg-[#222428] px-5 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-[#ECEBE6] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(17,17,17,0.18)] transition-all duration-150 hover:bg-[#111111] sm:inline-flex"
          >
            GET IN TOUCH
          </Link>

          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
