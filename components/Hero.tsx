"use client";

import Image from "next/image";
import Link from "next/link";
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
        className="flex min-h-[calc(100vh-88px)] min-h-[calc(100dvh-88px)] w-full items-center dark:bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(192,139,99,0.08),transparent_70%)]"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-[5%] pb-10 pt-2 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-[72px] lg:pb-12 xl:px-[96px]">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            animate="visible"
            className="flex flex-col items-start justify-center lg:col-span-6 xl:col-span-6"
          >
            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="font-sans text-[clamp(3.25rem,5.8vw,5.25rem)] font-normal leading-[1.14] tracking-[-0.03em] text-[var(--fg)]"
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
              className="mt-5 max-w-[490px] font-sans text-[15px] leading-[1.58] text-[var(--fg-body)] sm:text-[15.5px]"
            >
              I build software that ships—end to end. Full-stack systems,
              guarded LLM orchestration, computer vision pipelines, and the
              backend infrastructure that keeps them resilient.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-6">
              <LocationClockPills />
            </motion.div>

            <motion.div variants={itemVariants} className="mt-5">
              <Link
                href="/contact"
                className="sculpted-cta-pill group font-sans text-[15px] font-light tracking-[0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                <span>Lets Build Something</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <div className="flex items-center justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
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
              className="relative flex w-full max-w-[430px] select-none items-center justify-center lg:mt-2 xl:max-w-[470px]"
            >
              {/* Dark-mode warm maroon / light brown ambient backdrop glow (no box edges) */}
              <div
                aria-hidden="true"
                className="hero-portrait-glow pointer-events-none absolute inset-[-12%] rounded-full opacity-90 blur-3xl"
              />

              {/* Light Mode Portrait (unchanged) */}
              <Image
                src="/images/hero-portrait.png"
                alt="Charcoal pencil sketch portrait of Soumik Kar"
                width={960}
                height={1120}
                priority
                className="relative z-10 h-auto max-h-[76dvh] w-full object-contain mix-blend-multiply dark:hidden"
              />

              {/* Dark Mode Portrait (White-Pencil Sketch) */}
              <Image
                src="/images/White-Pencil Portrait of a Confident Gentleman.png"
                alt="White-pencil sketch portrait of Soumik Kar"
                width={960}
                height={1120}
                priority
                className="hero-portrait-img relative z-10 hidden h-auto max-h-[76dvh] w-full object-contain dark:block"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
