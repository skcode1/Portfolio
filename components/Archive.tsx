import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS } from "@/data/projects";

export function Archive() {
  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="mx-auto max-w-container scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-mono-label text-accent">Index</p>
          <h2 id="archive-heading" className="type-h2 mt-2 text-fg">
            Archive &amp; Utilities
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">
          6 additional repositories &amp; guides
        </p>
      </div>

      <ul className="divide-y divide-line rounded-card border border-line bg-surface shadow-card">
        {ARCHIVE_PROJECTS.map((item) => (
          <li key={item.title}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-150 hover:bg-surface-hover"
            >
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-sm font-semibold text-fg transition-colors group-hover:text-accent">
                  {item.title}
                </span>
                <span className="font-mono text-xs text-muted">
                  {item.summary}
                </span>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
