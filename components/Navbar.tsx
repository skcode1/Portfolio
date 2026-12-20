import Image from "next/image";
import Link from "next/link";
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
    <header className="sticky top-0 z-40 w-full shrink-0 bg-[#ECEBE6]/92 backdrop-blur-md dark:bg-[var(--bg)]/92">
      <div className="relative mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-5">
        {/* Left Brand Lockup */}
        <Link
          href="/#top"
          aria-label="Soumik Kar — Back to top"
          className="flex shrink-0 items-center gap-3"
        >
          <span className="h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border border-[#4A3525]/20 bg-[#DFD7CE]">
            <Image
              src="/images/avatar.png"
              alt="Soumik Kar"
              width={44}
              height={44}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-script text-2xl font-bold leading-none text-[#111111] dark:text-[var(--fg)]">
              Soumik Kar
            </span>
            <span className="mt-0.5 font-mono text-[11px] tracking-tight text-[#2A2D34]/75 dark:text-[var(--muted)]">
              AI &amp; Full-Stack Engineer
            </span>
          </span>
        </Link>

        {/* Center Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 font-mono text-xs uppercase tracking-[0.08em] text-[#2A2D34] dark:text-[var(--muted)] md:flex lg:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={
                item.active
                  ? "rounded-full border border-[#4A3525]/15 bg-[#DFD7CE] px-4 py-1.5 font-medium text-[#111111] shadow-[inset_0_2px_4px_rgba(74,53,37,0.22)] dark:border-[var(--line)] dark:bg-[var(--surface-recessed)] dark:text-[var(--fg)]"
                  : "transition-colors hover:text-[#111111] dark:hover:text-[var(--fg)]"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden items-center justify-center rounded-full bg-[#222428] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#ECEBE6] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_2px_6px_rgba(17,17,17,0.18)] transition-all hover:bg-[#111111] sm:inline-flex"
          >
            GET IN TOUCH
          </Link>

          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
