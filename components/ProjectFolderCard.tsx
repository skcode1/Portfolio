"use client";

import Link from "next/link";
import type { FlagshipProject } from "@/data/projects";

export function ProjectFolderCard({ project }: { project: FlagshipProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-folder={project.number}
      style={{
        background:
          "linear-gradient(135deg, var(--folder-from) 0%, var(--folder-mid) 55%, var(--folder-to) 100%)",
      }}
      className="group relative flex h-[320px] w-full flex-col overflow-hidden rounded-[20px] border border-[var(--line)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      {/* Hover-Reveal App Squircle Emblem (Hidden Inside Folder Pocket at Rest) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[16%] z-10 flex h-14 w-14 -translate-x-1/2 translate-y-4 items-center justify-center rounded-[16px] border border-white/25 bg-black/25 font-mono text-lg font-bold text-white opacity-0 shadow-[0_12px_28px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
      >
        {project.number}
      </div>

      {/* Angled Front Folder Flap (Covers Lower ~74% at Rest, Slides Down on Hover) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex h-[74%] flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[36px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        {/* Top Notched Edge SVG */}
        <svg
          viewBox="0 0 400 36"
          preserveAspectRatio="none"
          className="block h-9 w-full shrink-0 translate-y-[1px]"
          aria-hidden="true"
        >
          <path
            d="M0,36 L0,0 L96,0 C118,0 128,36 154,36 L400,36 Z"
            fill="var(--surface)"
          />
        </svg>

        {/* Flap Body */}
        <div className="flex flex-1 flex-col justify-between bg-[var(--surface)] px-6 pb-6 pt-1">
          {/* Top Row: Bold Index Numeral Inside Raised Tab + Diagonal Arrow */}
          <div className="flex items-start justify-between">
            <span className="-mt-7 font-sans text-[24px] font-semibold leading-none text-[var(--fg)] tabular-nums">
              {project.number}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-sm text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
            >
              ↗
            </span>
          </div>

          {/* Bottom Content Stack */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[var(--accent)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                />
                <span className="truncate">{project.category}</span>
              </span>
              <span className="shrink-0 font-mono text-[11.5px] text-[var(--muted)] tabular-nums">
                {project.year}
              </span>
            </div>

            <h3 className="mt-1.5 font-sans text-[19px] font-semibold leading-snug text-[var(--fg)]">
              {project.title}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--muted)]">
              {project.summary}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
