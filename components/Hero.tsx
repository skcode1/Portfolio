"use client";

import Image from "next/image";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { LocationClockPills } from "@/components/LocationClockPills";

const HEADLINE_WORDS = ["Builder.", "Thinker.", "Tinkerer."] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="hero-heading"
        className="flex min-h-[calc(100vh-72px)] min-h-[calc(100dvh-72px)] w-full items-center py-4 dark:bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(59,130,246,0.08),transparent_70%)]"
      >
        <div className="mx-auto grid w-full max-w-[1340px] grid-cols-1 items-center gap-8 px-8 lg:grid-cols-12 lg:gap-6 lg:px-14">
          {/* Left Column — Staggered Editorial Entrance */}
          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            animate="visible"
            className="flex flex-col items-start justify-center lg:col-span-6 xl:col-span-6"
          >
            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="font-sans text-[clamp(3.25rem,6.2vw,5.25rem)] font-normal leading-[1.12] tracking-[-0.03em] text-[var(--fg)]"
            >
              {HEADLINE_WORDS.map((word) => (
                <span key={word} className="block">
                  <motion.span
                    whileHover={shouldReduceMotion ? undefined : { x: 6 }}
                    transition={{ type: "spring", stiffness: 340, damping: 28 }}
                    className="inline-block cursor-default transition-colors duration-200 hover:text-[var(--accent)]"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-[490px] font-sans text-[15px] leading-[1.58] text-[var(--fg-body)] sm:text-[16px]"
            >
              I build software that ships—end to end. Full-stack systems,
              guarded LLM orchestration, computer vision pipelines, and the
              backend infrastructure that keeps them resilient.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-7">
              <LocationClockPills />
            </motion.div>

            <motion.div variants={itemVariants} className="mt-5">
              <a
                href="#contact"
                onClick={(e) => {
                  const target = document.getElementById("contact");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                      behavior: shouldReduceMotion ? "auto" : "smooth",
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
            </motion.div>
          </motion.div>

          {/* Right Column — Natural Portrait with Obsidian Architectural Frame in Dark Mode */}
          <div className="flex items-center justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : {
                      opacity: 1,
                      y: [0, -5, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.5, ease: "easeOut" },
                      y: {
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
              className="relative flex w-full max-w-[430px] select-none items-center justify-center dark:rounded-[20px] dark:border dark:border-white/10 dark:bg-[#111113] dark:p-3 dark:shadow-[0_20px_50px_rgba(0,0,0,0.65)] xl:max-w-[470px]"
            >
              <Image
                src="/images/hero-portrait.png"
                alt="Charcoal pencil sketch portrait of Soumik Kar"
                width={960}
                height={1120}
                priority
                className="h-auto max-h-[70dvh] w-full object-contain mix-blend-multiply dark:rounded-[12px] dark:mix-blend-normal dark:contrast-[1.06]"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
