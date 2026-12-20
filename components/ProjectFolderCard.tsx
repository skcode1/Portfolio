"use client";

import Link from "next/link";
import type { FlagshipProject } from "@/data/projects";

function ProjectEmblemGlyph({ number }: { number: FlagshipProject["number"] }) {
  switch (number) {
    case "01":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)]"
        >
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M8 16L16 8M11 8H16V13"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "02":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)]"
        >
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M5 14C7.5 11.5 10.5 11.5 12 13C13.5 14.5 16.5 14.5 19 12"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case "03":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)]"
        >
          <path
            d="M4 16L9.5 10.5L13.5 14.5L20 8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="8" r="1.75" fill="currentColor" />
        </svg>
      );
    case "04":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)]"
        >
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M5.5 6.5V17.5C5.5 18.9 8.4 20 12 20C15.6 20 18.5 18.9 18.5 17.5V6.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M5.5 12C5.5 13.4 8.4 14.5 12 14.5C15.6 14.5 18.5 13.4 18.5 12"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );
    case "05":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)]"
        >
          <circle cx="6.5" cy="17.5" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="17.5" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M8.5 15.5C11 13 13 11 15.5 8.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "06":
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[var(--fg)]"
        >
          <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}

export function ProjectFolderCard({ project }: { project: FlagshipProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-folder={project.number}
      className="group relative flex aspect-[4/4.3] flex-col justify-between overflow-hidden rounded-[18px] border border-[var(--line)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
    >
      {/* Upper Folder Cover Gradient Window (Hover-Interactive) */}
      <div className="folder-gradient-cover absolute inset-x-0 top-0 flex h-[56%] items-center justify-center px-6">
        <div className="flex h-16 w-16 scale-95 flex-col items-center justify-center rounded-[18px] border border-white/25 bg-[var(--surface)]/95 opacity-0 shadow-[0_12px_28px_rgba(0,0,0,0.38)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none">
          <ProjectEmblemGlyph number={project.number} />
          <span className="mt-0.5 font-mono text-[9px] font-semibold tracking-wider text-[var(--muted)]">
            {project.emblem}
          </span>
        </div>
      </div>

      {/* Lower Angled Notched Folder Flap */}
      <div className="relative z-10 mt-auto transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        {/* Stepped / Angled SVG Cap */}
        <div className="relative w-full">
          <svg
            height="34"
            viewBox="0 0 400 34"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block h-[34px] w-full"
          >
            <path
              d="M 0 14 Q 0 0 14 0 L 116 0 C 134 0 142 18 164 18 L 386 18 Q 400 18 400 32 L 400 34 L 0 34 Z"
              fill="var(--surface)"
            />
            <path
              d="M 0 14 Q 0 0 14 0 L 116 0 C 134 0 142 18 164 18 L 386 18 Q 400 18 400 32"
              fill="none"
              stroke="var(--line)"
              strokeWidth="1"
            />
          </svg>

          <span className="absolute left-6 top-2.5 font-mono text-xs font-semibold text-[var(--fg)] tabular-nums">
            {project.number}
          </span>

          <span
            aria-hidden="true"
            className="absolute right-6 top-5 font-mono text-sm text-[var(--muted)] transition-all duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[var(--accent)]"
          >
            ↗
          </span>
        </div>

        {/* Lower Card Content */}
        <div className="bg-[var(--surface)] px-6 pb-8 pt-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            <span className="truncate">{project.category}</span>
            <span className="shrink-0 tabular-nums">{project.year}</span>
          </div>

          <h3 className="mt-2 font-sans text-lg font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
            {project.summary}
          </p>
        </div>
      </div>
    </Link>
  );
}
