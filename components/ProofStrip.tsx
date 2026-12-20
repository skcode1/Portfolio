import { PROFILE } from "@/data/profile";

export function ProofStrip() {
  return (
    <section
      aria-label="Verified engineering highlights"
      className="mx-auto max-w-container px-5 pb-12 sm:px-8 sm:pb-16"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PROFILE.proofStrip.map((tile) => (
          <div
            key={tile.metric}
            title={tile.source}
            className="rounded-card border border-line bg-surface p-5 shadow-card"
          >
            <div className="font-mono text-lg font-medium tracking-tight text-fg">
              {tile.metric}
            </div>
            <p className="mt-1.5 text-sm text-muted">{tile.context}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

