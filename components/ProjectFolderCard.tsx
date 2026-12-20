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
          "linear-gradient(135deg, var(--folder-from) 0%, var(--folder-mid) 52%, var(--folder-to) 100%)",
      }}
      className="group relative block h-[340px] w-full overflow-hidden rounded-[20px] border border-[var(--line)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Layer 2: Hover-Reveal App Squircle Badge (Top Pocket) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[13%] z-10 flex h-14 w-14 -translate-x-1/2 translate-y-3 items-center justify-center rounded-[16px] border border-white/25 bg-black/45 font-mono text-lg font-bold text-white opacity-0 shadow-[0_12px_28px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
      >
        {project.number}
      </div>

      {/* Layer 3: Animated Upper Folder Flap & Notched Edge (Index + Arrow Only) */}
      <div className="pointer-events-none absolute inset-x-0 top-[28%] z-20 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[38px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <svg
          viewBox="0 0 400 36"
          preserveAspectRatio="none"
          className="block h-9 w-full shrink-0 translate-y-[1px]"
          aria-hidden="true"
        >
          <path
            d="M0,36 L0,0 L96,0 C118,0 128,36 154,36 L400,36 Z"
            fill="var(--folder-glass-notch-fill)"
          />
          {/* Glossy top-edge specular stroke */}
          <path
            d="M0,1 L96,1 C118,1 128,35.5 154,35.5 L400,35.5"
            fill="none"
            stroke="var(--folder-glass-border)"
            strokeWidth="1.25"
          />
        </svg>
        {/* Top tab bar & glossy glass backing (no overflow-hidden so -mt-7 numeral stays visible inside the SVG tab) */}
        <div
          className="relative flex h-[240px] w-full items-start justify-between px-6 pt-0 backdrop-blur-2xl backdrop-saturate-150"
          style={{
            background: "var(--folder-glass-bg)",
            boxShadow: "var(--folder-glass-edge-shadow)",
          }}
        >
          {/* Subtle diagonal glossy reflection overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--folder-glass-sheen)" }}
          />

          <span className="relative z-10 -mt-7 font-sans text-[22px] font-semibold leading-none text-[var(--fg)] tabular-nums">
            {project.number}
          </span>
          <span
            aria-hidden="true"
            className="relative z-10 mt-0.5 text-[15px] text-[var(--muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          >
            ↗
          </span>
        </div>
      </div>

      {/* Layer 4: Permanently Pinned Bottom Content Block */}
      <div
        className="absolute inset-x-0 bottom-0 z-30 flex flex-col px-6 pb-6 pt-3 backdrop-blur-xl"
        style={{
          borderTop: "1px solid var(--folder-glass-border)",
        }}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            />
            <span className="truncate">{project.category}</span>
          </span>
          <span className="shrink-0 tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-1.5 font-sans text-[19px] font-semibold leading-snug text-[var(--fg)]">
          {project.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>
      </div>
    </Link>
  );
}
