import { PROFILE } from "@/data/profile";

export function Principles() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="mx-auto max-w-container scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10">
        <p className="type-mono-label text-accent">Engineering Telemetry</p>
        <h2 id="principles-heading" className="type-h2 mt-2 text-fg">
          Focus &amp; Principles
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="rounded-card border border-line bg-surface p-6 shadow-card lg:col-span-5">
          <h3 className="type-mono-label text-muted">Current focus</h3>
          <ul className="mt-5 divide-y divide-line">
            {PROFILE.currentFocus.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-0.5 py-3.5 first:pt-0 last:pb-0"
              >
                <span className="text-sm font-semibold text-fg">
                  {item.title}
                </span>
                <span className="font-mono text-xs text-muted">
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-card border border-line bg-surface p-6 shadow-card lg:col-span-7">
          <h3 className="type-mono-label text-muted">Principles</h3>
          <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROFILE.principles.map((principle) => (
              <li
                key={principle.number}
                className="rounded-tag border border-line bg-surface-2 p-4"
              >
                <div className="font-mono text-xs text-accent">
                  {principle.number}
                </div>
                <h4 className="mt-2 text-sm font-semibold text-fg">
                  {principle.title}
                </h4>
                <p className="mt-1 text-sm text-muted">{principle.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

