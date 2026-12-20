import { PROFILE } from "@/data/profile";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1120px] px-6 pb-14 pt-14 sm:pb-20 sm:pt-20"
    >
      <h1
        id="hero-heading"
        className="type-display text-[var(--text-primary)]"
      >
        <span className="block">Builder.</span>
        <span className="block">Researcher.</span>
        <span className="block">Explorer.</span>
      </h1>

      <p className="mt-7 max-w-[640px] text-[16px] leading-[1.6] text-[var(--text-secondary)]">
        {PROFILE.heroIntro}
      </p>
    </section>
  );
}
