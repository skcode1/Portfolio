"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { SkillFolderDefinition, SkillCategoryId } from "@/data/stack";

export function SkillDomainGlyph({
  category,
  className = "text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]",
  size = 18,
}: {
  category: Exclude<SkillCategoryId, "all">;
  className?: string;
  size?: number;
}) {
  switch (category) {
    case "languages":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ai-ml":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle
            cx="6"
            cy="12"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="18"
            cy="7"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="18"
            cy="17"
            r="2.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M8.1 11.1L15.9 7.8M8.1 12.9L15.9 16.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "backend":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="4"
            y="4.5"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="4"
            y="13.5"
            width="16"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <circle cx="8" cy="7.5" r="0.9" fill="currentColor" />
          <circle cx="8" cy="16.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "frontend":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M3.5 9.5H20.5M9.5 9.5V19.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );
    case "tools":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M4.5 7.5L9.5 12L4.5 16.5M12 16.5H19.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
  }
}

interface SkillFolderProps {
  folder: SkillFolderDefinition;
  isOpen: boolean;
  onToggle: () => void;
}

export function SkillFolder({ folder, isOpen, onToggle }: SkillFolderProps) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const popOutItems = folder.items.slice(0, 6);

  const backColor =
    folder.id === "frontend"
      ? "#C29258"
      : folder.id === "backend"
        ? "#B34B24"
        : "#5E3224";

  // Back wall stays 100% stationary; only the front metallic flap hinges straight forward
  const flapRotateX = shouldReduceMotion
    ? 0
    : isOpen
      ? -24
      : isHovered
        ? -11
        : 0;

  const flapTranslateY = shouldReduceMotion
    ? 0
    : isOpen
      ? 6
      : isHovered
        ? 2
        : 0;

  return (
    <div className={`relative pt-14 ${isOpen ? "z-30" : "z-10"}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`folder-tray-${folder.id}`}
        onClick={onToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ perspective: 1100 }}
        className="group relative block aspect-[276/163] w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] rounded-[14px]"
      >
        {/* Layer 1 (z-0): Stationary Folder Backing (Exact match to PNG tab silhouette: x=0..96, y=0..17; body y=18..162 in 276×163) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {/* Top-left raised tab */}
          <div
            style={{ backgroundColor: backColor }}
            className="absolute left-0 top-0 h-[16%] w-[35.1%] rounded-t-[11px] dark:border-x dark:border-t dark:border-white/[0.1]"
          />
          {/* Main flat stationary back pocket */}
          <div
            style={{ backgroundColor: backColor }}
            className="absolute inset-x-0 bottom-0 top-[11%] rounded-[14px] shadow-[0_12px_26px_rgba(0,0,0,0.12)] dark:border dark:border-white/[0.1] dark:shadow-[0_16px_32px_rgba(0,0,0,0.48)]"
          />
        </div>

        {/* Layer 2 (z-10): Clean, Structured Stacked Pop-Out Skill Badges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[6%] bottom-[calc(100%-26px)] z-10 flex flex-col items-center gap-2 pb-2"
        >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 28, scale: 0.92 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 20, scale: 0.94 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : {
                        type: "spring",
                        stiffness: 320,
                        damping: 26,
                      }
                }
                className="flex w-full flex-col items-center gap-1.5"
              >
                {/* Top Row (First 3 Skills — slightly tucked behind bottom row like stacked cards) */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {popOutItems.slice(0, 3).map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 20 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.12 }
                          : {
                              type: "spring",
                              stiffness: 340,
                              damping: 24,
                              delay: 0.04 + index * 0.03,
                            }
                      }
                      className="inline-flex items-center whitespace-nowrap rounded-[9px] border border-[var(--line-strong)] bg-[var(--surface)]/95 px-2.5 py-1 text-[11px] font-medium text-[var(--fg)] shadow-[0_6px_14px_rgba(0,0,0,0.10)] backdrop-blur-sm"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>

                {/* Bottom Row (Next 3 Skills — slightly wider & elevated in front for a layered stack) */}
                <div className="z-10 -mt-0.5 flex flex-wrap items-center justify-center gap-1.5">
                  {popOutItems.slice(3, 6).map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 24 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.12 }
                          : {
                              type: "spring",
                              stiffness: 360,
                              damping: 24,
                              delay: index * 0.03,
                            }
                      }
                      className="inline-flex items-center whitespace-nowrap rounded-[9px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1.5 text-[11.5px] font-medium text-[var(--fg)] shadow-[0_10px_22px_rgba(0,0,0,0.14)]"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Layer 3 (z-20): Hinged Front Metallic Flap (Only y=18..162 body hinges straight forward) */}
        <motion.div
          initial={false}
          animate={{
            rotateX: flapRotateX,
            y: flapTranslateY,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0.12 }
              : { type: "spring", stiffness: 280, damping: 24 }
          }
          style={{
            transformOrigin: "bottom center",
            transformPerspective: 1100,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-x-0 bottom-0 top-[11%] z-20 select-none"
        >
          {/* Clip out the PNG's baked top-left tab (y=0..17) & bottom padding (y=163..183) */}
          <div className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_14px_26px_rgba(0,0,0,0.18)]">
            <Image
              src={folder.coverImage}
              alt={`${folder.title} folder`}
              width={276}
              height={184}
              priority
              unoptimized
              className="pointer-events-none absolute left-0 top-[-12.41%] h-[126.9%] w-full max-w-none select-none"
            />
          </div>

          {/* Plain text OPEN / CLOSE toggle baseline-aligned with baked-in folder label */}
          <span className="pointer-events-none absolute bottom-[14.5%] right-[6%] z-30 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.1em] text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-colors duration-200 group-hover:text-white">
            <span>{isOpen ? "close" : "open"}</span>
            <span
              aria-hidden="true"
              className={`inline-block transition-transform duration-200 ${
                isOpen ? "rotate-180" : "group-hover:translate-y-0.5"
              }`}
            >
              ↓
            </span>
          </span>
        </motion.div>
      </button>
    </div>
  );
}
