"use client";

import Image from "next/image";
import { LocationClockPills } from "@/components/LocationClockPills";

const HEADLINE_WORDS = ["Builder.", "Thinker.", "Tinkerer."] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[calc(100vh-76px)] min-h-[calc(100dvh-76px)] w-full flex-col justify-center"
    >
      <div className="mx-auto grid w-full max-w-[1340px] flex-1 grid-cols-1 items-center gap-8 px-8 py-6 lg:grid-cols-12 lg:gap-6 lg:px-14">
        {/* Left Column */}
        <div className="flex flex-col items-start justify-center lg:col-span-6 xl:col-span-6">
          <h1
            id="hero-heading"
            className="font-sans text-[clamp(3.25rem,6.2vw,5.25rem)] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] dark:text-[var(--fg)]"
          >
            {HEADLINE_WORDS.map((word) => (
              <span
                key={word}
                className="block cursor-default transition-transform duration-200 hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
              >
                {word}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-[490px] font-sans text-[15px] leading-[1.58] text-[#2A2D34] dark:text-[var(--fg-body)] sm:text-[16px]">
            I build software that ships—end to end. Full-stack systems, guarded
            LLM orchestration, computer vision pipelines, and the backend
            infrastructure that keeps them resilient.
          </p>

          <div className="mt-7">
            <LocationClockPills />
          </div>

          <div className="mt-5">
            <a
              href="#contact"
              onClick={(e) => {
                const target = document.getElementById("contact");
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                  window.history.pushState(null, "", "#contact");
                }
              }}
              className="sculpted-cta-pill group font-sans text-[15px] font-light tracking-[0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              <span>Lets Build Something</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex items-center justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
          <div className="relative flex w-full max-w-[430px] select-none items-center justify-center xl:max-w-[470px]">
            <Image
              src="/images/hero-portrait.png"
              alt="Charcoal pencil sketch portrait of Soumik Kar"
              width={960}
              height={1120}
              priority
              className="hero-sketch h-auto max-h-[76dvh] w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
