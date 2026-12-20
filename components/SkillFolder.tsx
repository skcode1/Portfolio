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

const FAN_ROTATIONS = [-6, 0, 6, -4, 3, -3] as const;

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
    <div className="relative flex flex-col items-center pt-16">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`folder-tray-${folder.id}`}
        aria-label={`${folder.title} (${folder.countLabel}) — click to ${isOpen ? "close" : "open"}`}
        onClick={onToggle}
        className="group relative block w-full cursor-pointer rounded-[18px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
      >
        {/* Subtle inset back pocket visible only when front PNG flap tilts open */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: folder.backPocketColor }}
          className={`pointer-events-none absolute inset-x-[4%] bottom-[2%] top-[18%] z-0 rounded-[14px] transition-opacity duration-300 dark:border dark:border-white/[0.12] ${
            isOpen ? "opacity-95" : "opacity-0 group-hover:opacity-70"
          }`}
        />

        {/* Pop-Out Skill Badges Layer (z-10, tucked behind PNG cover at rest) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-[calc(100%-34px)] z-10 flex flex-wrap items-end justify-center gap-1.5 pb-1"
        >
          {/* Subtle peeking paper tabs behind top edge when closed */}
          <div
            className={`absolute inset-x-6 -bottom-2 flex items-end justify-center gap-2 transition-all duration-200 ${
              isOpen
                ? "opacity-0"
                : "opacity-80 group-hover:-translate-y-2 group-hover:opacity-100"
            }`}
          >
            <span className="h-4 w-14 rounded-t-[8px] border border-[var(--line)] bg-[var(--surface)]/90 shadow-sm" />
            <span className="h-5 w-16 rounded-t-[8px] border border-[var(--line)] bg-[var(--surface)] shadow-sm" />
            <span className="h-4 w-12 rounded-t-[8px] border border-[var(--line)] bg-[var(--surface)]/90 shadow-sm" />
          </div>

          {popOutItems.map((skill, index) => {
            const fanRotate = shouldReduceMotion
              ? 0
              : FAN_ROTATIONS[index % FAN_ROTATIONS.length];
            const closedY = shouldReduceMotion ? 0 : 28;
            const openY = shouldReduceMotion ? 0 : -4 - (index % 3) * 4;

            return (
              <motion.span
                key={skill.name}
                initial={false}
                animate={
                  isOpen
                    ? {
                        opacity: 1,
                        y: openY,
                        scale: 1,
                        rotate: fanRotate,
                      }
                    : {
                        opacity: 0,
                        y: closedY,
                        scale: 0.78,
                        rotate: 0,
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : {
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                        delay: isOpen ? index * 0.035 : 0,
                      }
                }
                className="flex items-center gap-1.5 whitespace-nowrap rounded-[12px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-medium text-[var(--fg)] shadow-[0_10px_24px_rgba(0,0,0,0.16)]"
              >
                <SkillDomainGlyph
                  category={skill.category}
                  size={13}
                  className="shrink-0 text-[var(--accent)]"
                />
                <span>{skill.name}</span>
              </motion.span>
            );
          })}

          {remainingCount > 0 && (
            <motion.span
              initial={false}
              animate={
                isOpen
                  ? {
                      opacity: 1,
                      y: shouldReduceMotion ? 0 : -6,
                      scale: 1,
                      rotate: shouldReduceMotion ? 0 : 2,
                    }
                  : {
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : 28,
                      scale: 0.78,
                      rotate: 0,
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.12 }
                  : {
                      type: "spring",
                      stiffness: 340,
                      damping: 22,
                      delay: isOpen ? popOutItems.length * 0.035 : 0,
                    }
              }
              className="whitespace-nowrap rounded-[12px] border border-[var(--line-strong)] bg-[var(--grid-surface)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
            >
              +{remainingCount} more
            </motion.span>
          )}
        </div>

        {/* Front Folder Cover — PNG Artwork with 3D tilt on hover/click */}
        <motion.div
          style={{ transformOrigin: "bottom center", transformPerspective: 900 }}
          initial={false}
          animate={{
            rotateX: shouldReduceMotion ? 0 : isOpen ? -28 : 0,
            y: shouldReduceMotion ? 0 : isOpen ? 8 : 0,
            scale: shouldReduceMotion ? 1 : isOpen ? 1.01 : 1,
          }}
          whileHover={
            isOpen || shouldReduceMotion ? undefined : { rotateX: -12 }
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
            alt={`${folder.title} folder (${folder.countLabel})`}
            width={298}
            height={184}
            priority
            unoptimized
            className="block h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.55)]"
          />

          {/* Compact Smoky Off-White Glossy Glass Pill (Identical look for OPEN + & CLOSE × across all 3 folders) */}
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
            className="pointer-events-none absolute bottom-[12.5%] right-[6%] z-30 inline-flex h-[15.5%] min-w-[21%] items-center justify-center gap-1 rounded-full border border-white/45 px-2.5 font-sans text-[clamp(9px,0.88vw,11.5px)] font-bold uppercase leading-none tracking-[0.04em] text-white backdrop-blur-md backdrop-saturate-150"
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

      {/* Subtle active indicator pill beneath folder base */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: folder.primaryColor }}
        className={`mt-3 h-1 w-10 rounded-full transition-all duration-200 ${
          isOpen ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
        }`}
      />
    </div>
  );
}
