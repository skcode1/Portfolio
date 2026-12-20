import { STACK_DOMAINS } from "@/data/stack";

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-[1120px] scroll-mt-20 px-6 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-mono-label text-muted">Technical Inventory</p>
          <h2 id="stack-heading" className="type-h2 mt-2 text-fg">
            Stack
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">
          5 core domains · Production &amp; academic systems
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {STACK_DOMAINS.map((group) => (
          <div
            key={group.domain}
            className="rounded-card border border-line bg-surface p-6 shadow-card"
          >
            <h3 className="type-mono-label text-muted">{group.domain}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5 list-none p-0">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
