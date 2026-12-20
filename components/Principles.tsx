import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { FLAGSHIP_PROJECTS } from "@/data/projects";

export function Principles() {
  return (
    <section
      id="lab"
      aria-labelledby="principles-heading"
      className="mx-auto max-w-[1120px] scroll-mt-20 border-t border-[var(--border-subtle)] px-6 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="type-mono-label text-[var(--text-secondary)]">
            Lab &amp; Architecture
          </p>
          <h2 id="principles-heading" className="type-h2 mt-2 text-fg">
            Focus &amp; Principles
          </h2>
        </div>
        <p className="text-[13px] text-[var(--text-secondary)]">
          Interactive system diagrams &amp; runtime constraints
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[4px] bg-[var(--bg-surface)] p-7 lg:col-span-5">
          <h3 className="type-mono-label text-[var(--text-secondary)]">
            Current focus
          </h3>
          <ul className="mt-5 flex flex-col divide-y divide-[var(--border-subtle)]">
            {PROFILE.currentFocus.map((item) => (
              <li
                key={item.title}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[4px] bg-[var(--bg-surface)] p-7 lg:col-span-7">
          <h3 className="type-mono-label text-[var(--text-secondary)]">
            Principles
          </h3>
          <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROFILE.principles.map((principle) => (
              <li
                key={principle.number}
                className="grid grid-cols-[2rem_1fr] gap-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums">
                  {principle.number}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {principle.title}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {principle.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Deep-dive architecture links */}
      <div className="mt-6 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:px-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="type-mono-label text-[var(--text-secondary)]">
            Architecture Diagrams
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {FLAGSHIP_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}#${project.slug}:architecture`}
                className="group inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
              >
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {project.number}
                </span>
                <span>{project.title}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
