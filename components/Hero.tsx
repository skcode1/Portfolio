import Image from "next/image";
import { LiveClock } from "@/components/LiveClock";

const HEADLINE_WORDS = ["Builder.", "Thinker.", "Tinkerer."] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1120px] px-6 pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Stacked Headline, Subcopy, and Tactile 3D Pills */}
        <div className="lg:col-span-7">
          <h1
            id="hero-heading"
            className="type-display text-[#111111] dark:text-[var(--text-primary)]"
          >
            {HEADLINE_WORDS.map((word) => (
              <span
                key={word}
                className="block w-fit cursor-default transition-all duration-200 hover:translate-x-1.5 hover:text-[var(--accent-primary)]"
              >
                {word}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-[540px] text-[16px] leading-[1.6] text-[var(--text-secondary)] sm:text-[17px]">
            I build software that ships—end to end. Full-stack systems, guarded
            LLM orchestration, computer vision pipelines, and the backend
            infrastructure that keeps them resilient.
          </p>

          {/* Two Tactile 3D Bottom-Shadow Pills */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3.5 rounded-full border border-[#4A3525]/20 bg-[#ECEBE6] px-4 py-2.5 shadow-[0_4px_0_#4A3525] dark:border-[var(--border-subtle)] dark:bg-[var(--pill-bg)] dark:shadow-[0_4px_0_var(--espresso)]">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#4A3525] dark:bg-[var(--espresso)]"
                aria-hidden="true"
              />
              <span className="font-condensed text-[22px] font-semibold uppercase leading-none tracking-[0.04em] text-[#111111] dark:text-[var(--text-primary)] sm:text-[24px]">
                CHENNAI, TAMIL NADU, INDIA
              </span>
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#4A3525] dark:bg-[var(--espresso)]"
                aria-hidden="true"
              />
            </div>

            <div className="inline-flex items-center gap-3.5 rounded-full border border-[#4A3525]/20 bg-[#ECEBE6] px-4 py-2.5 shadow-[0_4px_0_#4A3525] dark:border-[var(--border-subtle)] dark:bg-[var(--pill-bg)] dark:shadow-[0_4px_0_var(--espresso)]">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#4A3525] dark:bg-[var(--espresso)]"
                aria-hidden="true"
              />
              <LiveClock className="text-[#111111] dark:text-[var(--text-primary)]" />
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#4A3525] dark:bg-[var(--espresso)]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Charcoal Sketch Portrait aligned right without cropping */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-[440px]">
            <Image
              src="/images/hero-portrait.png"
              alt="Charcoal sketch portrait of Soumik Kar"
              width={1114}
              height={1412}
              priority
              sizes="(max-width: 1024px) 90vw, 440px"
              className="hero-sketch h-auto w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
