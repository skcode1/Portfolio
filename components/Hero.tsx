import Image from "next/image";
import { LocationClockPills } from "@/components/LocationClockPills";

const HEADLINE_WORDS = ["Builder.", "Thinker.", "Tinkerer."] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100vh-76px)] min-h-[calc(100dvh-76px)] w-full flex-col justify-center py-6 lg:py-8"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-6 py-4 lg:grid-cols-12 lg:gap-8">
        {/* Left Column */}
        <div className="flex flex-col items-start lg:col-span-7">
          <h1
            id="hero-heading"
            className="font-sans text-[clamp(3.5rem,7.5vw,6.25rem)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#111111] dark:text-[var(--fg)]"
          >
            {HEADLINE_WORDS.map((word) => (
              <span key={word} className="block">
                <span className="inline-block cursor-default transition-all duration-200 hover:translate-x-2 hover:text-[#2F5BFF] motion-reduce:transition-none motion-reduce:hover:translate-x-0">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-[540px] font-sans text-base leading-[1.6] text-[#2A2D34] dark:text-[var(--fg-body)] sm:text-[17px]">
            I build software that ships—end to end. Full-stack systems, guarded
            LLM orchestration, computer vision pipelines, and the backend
            infrastructure that keeps them resilient.
          </p>

          <div className="mt-9">
            <LocationClockPills />
          </div>
        </div>

        {/* Right Column */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative flex w-full max-w-[440px] select-none justify-center lg:max-w-[480px] lg:justify-end">
            <Image
              src="/images/hero-portrait.png"
              alt="Charcoal pencil sketch portrait of Soumik Kar"
              width={960}
              height={1120}
              priority
              className="hero-sketch h-auto max-h-[74dvh] w-auto max-w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
