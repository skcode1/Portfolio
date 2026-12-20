"use client";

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
  const shouldReduceMotion = useReducedMotion();

  const popOutItems = folder.items.slice(0, 6);
  const remainingCount = Math.max(0, folder.items.length - popOutItems.length);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`folder-tray-${folder.id}`}
      aria-label={`${folder.title} (${folder.countLabel}) — ${isOpen ? "close" : "open"}`}
      className="group relative mx-auto flex w-full max-w-[380px] cursor-pointer flex-col items-center rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] max-md:pt-14"
    >
      {/* Layer 1: Pop-Out Skill Badges (Hidden behind PNG at rest, springs upward on click) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap justify-center gap-2 px-2"
      >
        <AnimatePresence>
          {isOpen &&
            popOutItems.map((skill, index) => (
              <motion.span
                key={skill.name}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24, scale: 0.8 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: -76 - (index % 2) * 16,
                        rotate: ((index % 3) - 1) * 4,
                        scale: 1,
                      }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 18, scale: 0.82 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : {
                        type: "spring",
                        stiffness: 340,
                        damping: 24,
                        delay: index * 0.035,
                      }
                }
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--fg)] shadow-[0_8px_20px_rgba(0,0,0,0.14)]"
              >
                <SkillDomainGlyph
                  category={skill.category}
                  size={13}
                  className="shrink-0 text-[var(--accent)]"
                />
                <span>{skill.name}</span>
              </motion.span>
            ))}
          {isOpen && remainingCount > 0 && (
            <motion.span
              key="remaining-count"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, scale: 0.8 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      y: -80,
                      rotate: 3,
                      scale: 1,
                    }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.82 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.12 }
                  : {
                      type: "spring",
                      stiffness: 340,
                      damping: 24,
                      delay: popOutItems.length * 0.035,
                    }
              }
              className="inline-flex items-center whitespace-nowrap rounded-[10px] border border-[var(--line-strong)] bg-[var(--grid-surface)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-[0_8px_20px_rgba(0,0,0,0.14)]"
            >
              +{remainingCount} more
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Layer 2: Single Clean PNG Folder Cover + Unified Smoky Glossy Glass Pill */}
      <motion.div
        style={{ transformOrigin: "bottom center" }}
        initial={false}
        animate={{
          scale: shouldReduceMotion ? 1 : isOpen ? 1.03 : 1,
          y: shouldReduceMotion ? 0 : isOpen ? 6 : 0,
        }}
        whileHover={
          isOpen || shouldReduceMotion ? undefined : { y: -4, scale: 1.015 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.12 }
            : { type: "spring", stiffness: 320, damping: 26 }
        }
        className="relative z-20 w-full select-none"
      >
        <Image
          src={folder.coverImage}
          alt={`${folder.title} folder`}
          width={276}
          height={184}
          priority
          unoptimized
          className="block h-auto w-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_16px_30px_rgba(0,0,0,0.52)]"
        />

        {/* Compact Smoky Off-White Glossy Glass OPEN + / CLOSE × Morph Pill (aligned flush with label y-center) */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scale: shouldReduceMotion ? 1 : isOpen ? 1.03 : 1,
            backgroundColor: isOpen
              ? "rgba(235, 232, 226, 0.30)"
              : "rgba(235, 232, 226, 0.24)",
          }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.1 }
              : { type: "spring", stiffness: 420, damping: 28 }
          }
          style={{
            backgroundImage:
              "linear-gradient(145deg, rgba(255, 255, 255, 0.42) 0%, rgba(226, 224, 219, 0.22) 48%, rgba(196, 193, 187, 0.16) 100%)",
            boxShadow:
              "inset 0 1px 1px rgba(255, 255, 255, 0.65), inset 0 -1px 1px rgba(0, 0, 0, 0.14), 0 4px 14px rgba(0, 0, 0, 0.18)",
          }}
          className="pointer-events-none absolute bottom-[17.5%] right-[5%] z-30 inline-flex h-[16%] min-w-[23%] items-center justify-center gap-1 rounded-full border border-white/45 px-2.5 font-sans text-[clamp(9px,0.88vw,11.5px)] font-bold uppercase leading-none tracking-[0.04em] text-white backdrop-blur-md backdrop-saturate-150"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 3 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }
              }
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]"
            >
              {isOpen ? "CLOSE" : "OPEN"}
            </motion.span>
          </AnimatePresence>

          {/* + smoothly rotates 45deg into × */}
          <motion.span
            initial={false}
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.1 }
                : { type: "spring", stiffness: 460, damping: 24 }
            }
            className="inline-block text-[1.15em] font-semibold leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]"
          >
            +
          </motion.span>
        </motion.span>
      </motion.div>
    </button>
  );
}
