import { EXPERIENCE } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-[1120px] scroll-mt-20 border-t border-[var(--border-subtle)] px-6 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-mono-label text-muted">Timeline</p>
          <h2 id="experience-heading" className="type-h2 mt-2 text-fg">
            Experience
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">
          Chronological · Newest first
        </p>
      </div>

      <ol className="divide-y divide-line rounded-card border border-line bg-surface shadow-card">
        {EXPERIENCE.map((item) => (
          <li
            key={`${item.period}-${item.role}-${item.organization}`}
            className="grid grid-cols-1 gap-3 p-6 md:grid-cols-12 md:gap-6"
          >
            <div className="md:col-span-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[0.8125rem] text-muted">
                  {item.period}
                </span>
                {item.current && (
                  <span className="rounded-pill border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
                    Active
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-sm font-medium text-fg">
                {item.organization}
              </div>
            </div>

            <div className="md:col-span-8">
              <h3 className="type-h3 text-fg">{item.role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
