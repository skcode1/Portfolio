import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Palette,
  PenTool,
} from "lucide-react";
import { EXPERIENCE } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { AboutGitHubCard } from "@/components/AboutGitHubCard";
import { AboutMiniClock } from "@/components/AboutMiniClock";

const INTERESTS = [
  {
    title: "Engineering",
    subtitle: "Systems & Applied AI",
    caption:
      "Building practical, low-footprint tools across Python, Java, React, and FastAPI — from <50 MB ONNX runtimes to guarded SQL engines.",
    tags: ["ONNX Runtime", "FastAPI", "Spring Boot"],
    icon: "engineering" as const,
  },
  {
    title: "Painting & Design",
    subtitle: "Visual Craft",
    caption:
      "Painting trains how I see color, space, and balance. I bring that same instinct to Figma, Photoshop, and Canva — and run peer workshops.",
    tags: ["Figma", "Canva", "UI Systems"],
    icon: "design" as const,
  },
  {
    title: "Writing & Rap",
    subtitle: "Creative Rhythm",
    caption:
      "Writing lyrics and rapping away from the terminal. Projects like Dastan and Khat sit right beside the code on the turntable above.",
    tags: ["Lyricism", "Storytelling", "Audio"],
    icon: "writing" as const,
  },
] as const;

const ROLE_TAGS: Record<string, string[]> = {
  "Google Student Ambassador": ["Gemini", "RAG", "Agentic AI"],
  "Design Co-Head": ["DSA", "Figma", "Canva"],
  "Contributor, then Campus Lead and Mentor": ["Git/GitHub", "PR Reviews", "Mentoring"],
  "Member": ["DSA", "CP", "Contests"],
  "Member, Design Team": ["Design", "Branding"],
  "Member, Research and Development Team": ["R&D", "Prototyping"],
  "Marketing Intern": ["Marketing", "Chennai"],
};

export function AboutExtendedSections() {
  const educationPrimary = PROFILE.education[0];

  return (
    <div className="mx-auto max-w-[1440px] space-y-20 px-[5%] pb-20 sm:px-10 lg:px-[72px] xl:px-[96px]">
      {/* 1. Interests Trio */}
      <section
        aria-labelledby="interests-heading"
        className="border-t border-[var(--line)] pt-16"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="interests-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[#1A1918] dark:text-[#F6F6F4]"
          >
            Beyond the{" "}
            <span className="font-amatic text-[1.22em] font-bold tracking-[0.04em] text-[#5A3A22] dark:text-[#C08B63]">
              terminal.
            </span>
          </h2>
          <p className="font-mono text-xs text-[var(--muted)]">
            Three lanes that feed each other
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {INTERESTS.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col justify-between rounded-[18px] border border-[#5A3A22]/15 bg-gradient-to-br from-white/75 via-[#F7F3EC]/70 to-[#DFD7CE]/45 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_8px_22px_rgba(0,0,0,0.05)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-1 hover:border-[#5A3A22]/35 dark:border-white/15 dark:from-[#1B1917]/85 dark:via-[#151412]/80 dark:to-[#11100F]/85 dark:hover:border-white/25"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-[#DFD7CE]/80 text-[#5A3A22] dark:bg-[#F2E0C7]/90 dark:text-[#5A3A22]">
                    {item.icon === "engineering" ? (
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    ) : item.icon === "design" ? (
                      <Palette className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <PenTool className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#5A3A22]/85 dark:text-[#C08B63]">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-[19px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted)]">
                  {item.caption}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#5A3A22]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#5A3A22] dark:bg-[#C08B63]/15 dark:text-[#F2E0C7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Experience & Education Timeline */}
      <section
        aria-labelledby="about-timeline-heading"
        className="border-t border-[var(--line)] pt-16"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="about-timeline-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[#1A1918] dark:text-[#F6F6F4]"
          >
            Experience &amp;{" "}
            <span className="text-[#5A3A22] dark:text-[#C08B63]">
              education.
            </span>
          </h2>
          <Link
            href="/experience"
            className="inline-flex w-fit items-center gap-1 border-b border-[var(--fg)]/35 pb-0.5 font-mono text-xs text-[var(--fg)] transition-colors hover:border-[#5A3A22] hover:text-[#5A3A22] dark:hover:border-[#C08B63] dark:hover:text-[#C08B63]"
          >
            <span>Full timeline page</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ol className="relative space-y-4 border-l border-[#5A3A22]/25 pl-6 dark:border-[#DFD7CE]/20 sm:pl-8">
          {/* Education Anchor */}
          <li className="relative rounded-[16px] border border-[#5A3A22]/20 bg-[#DFD7CE]/45 p-5 backdrop-blur-sm dark:border-[#C08B63]/25 dark:bg-[#1B1917]/80">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--bg)] bg-[#5A3A22] dark:bg-[#C08B63] sm:-left-[39px]"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A3A22]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5A3A22] dark:bg-[#C08B63]/20 dark:text-[#F2E0C7]">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{educationPrimary.period}</span>
                  </span>
                  <span className="rounded-full bg-white/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1A1918] tabular-nums dark:bg-white/10 dark:text-[#F6F6F4]">
                    {educationPrimary.grade}
                  </span>
                </div>
                <h3 className="mt-2 font-sans text-[16.5px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                  {educationPrimary.degree} · {educationPrimary.institution}
                </h3>
                <p className="mt-1 text-[13px] text-[var(--muted)]">
                  Core coursework spanning data structures, algorithms, DBMS,
                  operating systems, cloud, and applied machine learning.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-1.5 sm:max-w-[200px] sm:justify-end">
                {["CSE", "9.94 CGPA", "SRMIST"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#5A3A22]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#5A3A22] dark:bg-[#C08B63]/15 dark:text-[#F2E0C7]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </li>

          {/* Experience & Leadership Roles */}
          {EXPERIENCE.map((item) => {
            const tags = ROLE_TAGS[item.role] ?? [];
            return (
              <li
                key={`${item.period}-${item.role}`}
                className="relative rounded-[16px] border border-[#5A3A22]/12 bg-white/65 p-5 transition-colors hover:border-[#5A3A22]/30 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/20"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[30px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg)] sm:-left-[38px] ${
                    item.current
                      ? "bg-[#5A3A22] ring-4 ring-[#5A3A22]/15 dark:bg-[#C08B63] dark:ring-[#C08B63]/20"
                      : "bg-[#5A3A22]/45 dark:bg-[#DFD7CE]/45"
                  }`}
                />
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11.5px] text-[var(--muted)] tabular-nums">
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="rounded-full bg-[#5A3A22]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#5A3A22] dark:bg-[#C08B63]/20 dark:text-[#F2E0C7]">
                          Present
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-sans text-[15.5px] font-semibold text-[#1A1918] dark:text-[#F6F6F4]">
                      {item.role}
                    </h3>
                    <p className="text-[12.5px] font-medium text-[#5A3A22] dark:text-[#C08B63]">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 max-w-[68ch] text-[13px] leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                  {tags.length > 0 && (
                    <div className="flex shrink-0 flex-wrap gap-1.5 sm:max-w-[200px] sm:justify-end">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#5A3A22]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#5A3A22] dark:bg-[#C08B63]/15 dark:text-[#F2E0C7]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 3. GitHub & Open Source (@skcode1) */}
      <section
        aria-labelledby="oss-heading"
        className="border-t border-[var(--line)] pt-16"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="oss-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[#1A1918] dark:text-[#F6F6F4]"
          >
            GitHub &amp;{" "}
            <span className="text-[#5A3A22] dark:text-[#C08B63]">
              open source.
            </span>
          </h2>
          <p className="font-mono text-xs text-[var(--muted)]">
            Live public profile · @skcode1
          </p>
        </div>

        <AboutGitHubCard />
      </section>

      {/* 4. Personal Notes / Bento Strip */}
      <section
        aria-labelledby="notes-heading"
        className="border-t border-[var(--line)] pt-16"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="notes-heading"
            className="font-sans text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-[-0.03em] text-[#1A1918] dark:text-[#F6F6F4]"
          >
            Quick{" "}
            <span className="font-amatic text-[1.22em] font-bold tracking-[0.04em] text-[#5A3A22] dark:text-[#C08B63]">
              notes.
            </span>
          </h2>
          <p className="font-mono text-xs text-[var(--muted)]">
            Now, focus &amp; shortcuts
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <AboutMiniClock />
          </div>

          <div className="rounded-[16px] border border-[#5A3A22]/15 bg-gradient-to-br from-white/75 via-[#F7F3EC]/70 to-[#E8DED1]/60 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_8px_22px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/15 dark:from-[#1B1917]/85 dark:via-[#151412]/80 dark:to-[#11100F]/85 md:col-span-4">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C08B63]">
              Current Focus
            </span>
            <ul className="mt-3 space-y-2 text-[13px]">
              {PROFILE.currentFocus.map((focus) => (
                <li
                  key={focus.title}
                  className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] pb-1.5 last:border-b-0 last:pb-0"
                >
                  <span className="font-medium text-[#1A1918] dark:text-[#F6F6F4]">
                    {focus.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] text-[var(--muted)]">
                    {focus.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-[16px] border border-[#5A3A22]/15 bg-gradient-to-br from-white/75 via-[#F7F3EC]/70 to-[#E8DED1]/60 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_8px_22px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/15 dark:from-[#1B1917]/85 dark:via-[#151412]/80 dark:to-[#11100F]/85 md:col-span-4">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5A3A22] dark:text-[#C08B63]">
              Quick Links
            </span>
            <div className="mt-3 flex flex-col gap-2">
              {[
                { label: "Projects & Folder Index", href: "/projects" },
                { label: "Interactive Tech Stack", href: "/stack" },
                { label: "Contact & Collaboration", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between rounded-[10px] border border-[#5A3A22]/15 bg-white/60 px-3.5 py-2 text-[13px] font-medium text-[#1A1918] transition-colors hover:border-[#5A3A22]/40 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-[#F6F6F4] dark:hover:border-white/25"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#5A3A22] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#C08B63]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer CTA */}
      <section
        aria-label="Collaboration call to action"
        className="rounded-[22px] border border-[#5A3A22]/20 bg-gradient-to-br from-[#DFD7CE]/80 via-[#EAE3D9]/75 to-[#D5C9B9]/65 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_12px_30px_rgba(0,0,0,0.06)] dark:border-white/15 dark:from-[#1B1917] dark:via-[#151412] dark:to-[#11100F] sm:p-10"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[54ch]">
            <p className="font-amatic text-[26px] font-bold leading-none tracking-[0.05em] text-[#5A3A22] dark:text-[#C08B63]">
              Let&apos;s build something real.
            </p>
            <h2 className="mt-2 font-sans text-[clamp(1.6rem,2.8vw,2.2rem)] font-medium leading-tight tracking-[-0.025em] text-[#1A1918] dark:text-[#F6F6F4]">
              Open to SWE &amp; Applied AI/ML roles, collabs, and open-source
              work.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="sculpted-cta-pill group font-sans text-[14.5px] font-light tracking-[0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <span>Get in Touch</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b border-[#5A3A22]/50 pb-0.5 font-mono text-xs uppercase tracking-[0.06em] text-[#5A3A22] transition-colors hover:border-[#1A1918] hover:text-[#1A1918] dark:border-[#C08B63]/60 dark:text-[#C08B63] dark:hover:border-[#F6F6F4] dark:hover:text-[#F6F6F4]"
            >
              <span>Resume PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
